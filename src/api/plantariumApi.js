const PLANTARIUM_BASE = 'https://www.plantarium.ru';
const CLOUDFLARE_WORKER_PROXY = 'https://plantarium-proxy.evgenijantonyuk.workers.dev/?url=';
const CACHE_PREFIX = 'plantarium_taxon_v6_';
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const NEGATIVE_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 часа для неудачных попыток
const PROXY_TIMEOUT_MS = 7000;
const MAX_CONCURRENT_REQUESTS = 2;

// Очередь запросов, чтобы при загрузке списка из 30+ карточек прокси не блокировал запросы
let activeRequests = 0;
const requestQueue = [];
const inFlightMap = new Map();

function enqueueTask(taskFn) {
    return new Promise((resolve, reject) => {
        const run = async () => {
            activeRequests++;
            try {
                const res = await taskFn();
                resolve(res);
            } catch (err) {
                reject(err);
            } finally {
                activeRequests--;
                if (requestQueue.length > 0) {
                    const next = requestQueue.shift();
                    next();
                }
            }
        };

        if (activeRequests < MAX_CONCURRENT_REQUESTS) {
            run();
        } else {
            requestQueue.push(run);
        }
    });
}

/**
 * Формирует официальную короткую ссылку Плантариума по латинскому названию вида
 * Пример: https://www.plantarium.ru/ref/Oxytropis+lasiocarpa
 */
export function buildPlantariumRefUrl(latinName) {
    const clean = (latinName || '').trim().split(/\s+/).slice(0, 2).join('+');
    return `${PLANTARIUM_BASE}/ref/${encodeURIComponent(clean).replace(/%2B/g, '+')}`;
}

/**
 * Обёртка над fetch с жёстким таймаутом
 */
async function fetchWithTimeout(url, signal, timeoutMs = PROXY_TIMEOUT_MS) {
    const timeoutController = new AbortController();
    const timer = setTimeout(() => timeoutController.abort(), timeoutMs);

    const onExternalAbort = () => timeoutController.abort();
    if (signal) {
        if (signal.aborted) {
            clearTimeout(timer);
            throw new DOMException('Aborted', 'AbortError');
        }
        signal.addEventListener('abort', onExternalAbort, { once: true });
    }

    try {
        return await fetch(url, { signal: timeoutController.signal });
    } finally {
        clearTimeout(timer);
        if (signal) {
            signal.removeEventListener('abort', onExternalAbort);
        }
    }
}

/**
 * Загружает HTML страницы таксона через собственный Cloudflare Worker
 * с резервным переключением на публичные CORS-прокси.
 */
async function fetchHtmlViaProxies(targetUrl, signal) {
    const proxies = [
        async () => {
            const res = await fetchWithTimeout(
                `${CLOUDFLARE_WORKER_PROXY}${encodeURIComponent(targetUrl)}`,
                signal
            );
            if (!res.ok) return null;
            return await res.text();
        },
        async () => {
            const res = await fetchWithTimeout(
                `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`,
                signal
            );
            if (!res.ok) return null;
            const data = await res.json();
            return typeof data?.contents === 'string' ? data.contents : null;
        },
        async () => {
            const res = await fetchWithTimeout(
                `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`,
                signal
            );
            if (!res.ok) return null;
            return await res.text();
        },
    ];

    for (const fetchFn of proxies) {
        if (signal?.aborted) break;
        try {
            const html = await fetchFn();
            if (html && html.includes('plantarium')) {
                return html;
            }
        } catch (err) {
            if (signal?.aborted) throw err;
        }
    }
    return null;
}

/**
 * Извлекает с Плантариума фото, подписи с местами сборов (ареал),
 * русские названия, ключевые признаки и прямую ссылку на таксон.
 */
export async function fetchPlantariumTaxonData(latinName, signal) {
    const cleanKey = (latinName || '').trim().split(/\s+/).slice(0, 2).join(' ');
    if (!cleanKey) return null;

    const normalizedKey = cleanKey.toLowerCase();
    const cacheKey = CACHE_PREFIX + normalizedKey;

    try {
        const cachedRaw = localStorage.getItem(cacheKey);
        if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            const ttl = cached.data ? CACHE_TTL_MS : NEGATIVE_CACHE_TTL_MS;
            if (Date.now() - cached.timestamp < ttl) {
                return cached.data;
            }
        }
    } catch {
        // Игнорируем ошибки localStorage
    }

    if (inFlightMap.has(normalizedKey)) {
        return inFlightMap.get(normalizedKey);
    }

    const promise = enqueueTask(async () => {
        if (signal?.aborted) return null;

        const refUrl = buildPlantariumRefUrl(cleanKey);
        const html = await fetchHtmlViaProxies(refUrl, signal);

        if (!html) {
            if (!signal?.aborted) {
                try {
                    localStorage.setItem(
                        cacheKey,
                        JSON.stringify({ timestamp: Date.now(), data: null })
                    );
                } catch {
                    // Игнорируем переполнение localStorage
                }
            }
            return null;
        }

        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // Проверка: если вида нет на Плантариуме (страница 404, заглушка или отсутствие заголовка таксона)
        const bodyText = doc.body?.textContent || '';
        const h1Text = (doc.querySelector('h1')?.textContent || '').trim();
        const isMissingTaxon =
            /не найден|ничего не найдено|ошибка 404|нет такого таксона/i.test(bodyText) ||
            !h1Text ||
            !h1Text.toLowerCase().includes(normalizedKey.split(' ')[0]);

        if (isMissingTaxon) {
            if (!signal?.aborted) {
                try {
                    localStorage.setItem(
                        cacheKey,
                        JSON.stringify({ timestamp: Date.now(), data: null })
                    );
                } catch {
                    // Игнорируем переполнение localStorage
                }
            }
            return null;
        }

        const canonicalHref = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
        const taxonUrl = canonicalHref
            ? new URL(canonicalHref, PLANTARIUM_BASE).href
            : refUrl;

        const photos = [];
        const locations = new Set();

        doc.querySelectorAll('a[href*="/page/image/id/"]').forEach((link) => {
            const img = link.querySelector('img');
            if (!img) return;

            const rawSrc = img.getAttribute('src') || img.getAttribute('data-src');
            if (!rawSrc) return;

            const thumbUrl = new URL(rawSrc, PLANTARIUM_BASE).href;
            if (/(logo|icon|banner|no_photo|placeholder)/i.test(thumbUrl)) return;

            const largeUrl = thumbUrl
                .replace('/thumbs/', '/large/')
                .replace('/small/', '/large/');

            const cardBox = link.closest('div, figure, li, td') || link.parentElement;
            const caption = (cardBox?.textContent || '').replace(/\s+/g, ' ').trim();

            if (caption && caption.length > 8) {
                locations.add(caption);
            }

            const imagePageUrl = new URL(link.getAttribute('href'), PLANTARIUM_BASE).href;

            if (!photos.some((p) => p.thumb === thumbUrl)) {
                photos.push({
                    id: `plantarium-${photos.length}-${cleanKey}`,
                    thumb: thumbUrl,
                    large: largeUrl,
                    caption,
                    pageUrl: imagePageUrl,
                    source: 'Плантариум',
                });
            }
        });

        // Пропускаем первые 2 технических изображения страницы
        const filteredPhotos = photos.slice(2, 14);

        const russianNames = [];
        const navNoiseRe = /(русскоязычные|научные|синонимы|описание таксона|галерея субтаксонов|перечень субтаксонов|показать раздел|систематика|авторы таксона|красные книги)/i;

        doc.querySelectorAll('h2, h3, div, p, strong').forEach((el) => {
            if (/русскоязычные названия/i.test(el.textContent || '')) {
                const container = el.parentElement;
                if (container) {
                    container.querySelectorAll('li, p, div, span').forEach((node) => {
                        if (node.children.length > 0) return;
                        const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
                        if (
                            text &&
                            text.length > 3 &&
                            text.length < 70 &&
                            /[а-яё]/i.test(text) &&
                            !/^[a-z\s.-]+$/i.test(text) &&
                            !navNoiseRe.test(text)
                        ) {
                            russianNames.push(text);
                        }
                    });
                }
            }
        });

        const traits = [];
        const footerNoiseRe = /(обратная связь|наверх|войти|регистрация|поиск|помощь|о проекте|правила|статистика)/i;

        doc.querySelectorAll('table tr').forEach((tr) => {
            const cells = tr.querySelectorAll('td, th');
            if (cells.length >= 2) {
                const key = (cells[0].textContent || '').replace(/\s+/g, ' ').trim();
                const val = (cells[1].textContent || '').replace(/\s+/g, ' ').trim();
                if (
                    key &&
                    val &&
                    key.length < 45 &&
                    val.length < 140 &&
                    !footerNoiseRe.test(key) &&
                    !footerNoiseRe.test(val)
                ) {
                    traits.push(`${key}: ${val}`);
                }
            }
        });

        const redBooks = [];
        doc.querySelectorAll('a[href*="/page/redbook/"]').forEach((a) => {
            const title = (a.textContent || '').trim();
            if (title) redBooks.push(title);
        });

        const uniqueLocations = [...locations].slice(0, 6);
        const spreadFromLocations =
            uniqueLocations.length > 0
                ? `По данным фотонаблюдений на Плантариуме: ${uniqueLocations.join('; ')}.`
                : '';

        const uniqueRussianNames = [...new Set(russianNames)].slice(0, 4);
        const uniqueRedBooks = [...new Set(redBooks)];

        // Если ни фотографий, ни признаков, ни русских названий не найдено — считаем, что вида нет в базе
        const hasUsefulData =
            filteredPhotos.length > 0 ||
            traits.length > 0 ||
            uniqueRussianNames.length > 0 ||
            uniqueRedBooks.length > 0;

        if (!hasUsefulData) {
            if (!signal?.aborted) {
                try {
                    localStorage.setItem(
                        cacheKey,
                        JSON.stringify({ timestamp: Date.now(), data: null })
                    );
                } catch {
                    // Игнорируем переполнение localStorage
                }
            }
            return null;
        }

        const result = {
            taxonUrl,
            photos: filteredPhotos,
            russianNames: uniqueRussianNames,
            traitsSummary: traits.length > 0 ? `Ключевые признаки (Плантариум): ${traits.join('; ')}.` : '',
            spreadFromLocations,
            redBooks: uniqueRedBooks,
        };

        try {
            localStorage.setItem(
                cacheKey,
                JSON.stringify({ timestamp: Date.now(), data: result })
            );
        } catch {
            // Игнорируем переполнение localStorage
        }

        return result;
    }).finally(() => {
        inFlightMap.delete(normalizedKey);
    });

    inFlightMap.set(normalizedKey, promise);
    return promise;
}
