const PLANTARIUM_BASE = 'https://www.plantarium.ru';
const CACHE_PREFIX = 'plantarium_taxon_v2_';
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Формирует официальную короткую ссылку Плантариума по латинскому названию вида
 * Пример: https://www.plantarium.ru/ref/Oxytropis+lasiocarpa
 */
export function buildPlantariumRefUrl(latinName) {
    const clean = (latinName || '').trim().split(/\s+/).slice(0, 2).join('+');
    return `${PLANTARIUM_BASE}/ref/${encodeURIComponent(clean).replace(/%2B/g, '+')}`;
}

/**
 * Загружает HTML страницы таксона через резервные CORS-прокси
 */
async function fetchHtmlViaProxies(targetUrl, signal) {
    const proxies = [
        async () => {
            const res = await fetch(
                `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`,
                { signal }
            );
            if (!res.ok) return null;
            const data = await res.json();
            return typeof data?.contents === 'string' ? data.contents : null;
        },
        async () => {
            const res = await fetch(
                `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`,
                { signal }
            );
            if (!res.ok) return null;
            return await res.text();
        },
    ];

    for (const fetchFn of proxies) {
        try {
            const html = await fetchFn();
            if (html && html.includes('plantarium')) {
                return html;
            }
        } catch (err) {
            if (err?.name === 'AbortError') throw err;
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

    const cacheKey = CACHE_PREFIX + cleanKey.toLowerCase();
    try {
        const cachedRaw = localStorage.getItem(cacheKey);
        if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
                return cached.data;
            }
        }
    } catch {
        // Игнорируем ошибки localStorage
    }

    const refUrl = buildPlantariumRefUrl(cleanKey);
    const html = await fetchHtmlViaProxies(refUrl, signal);
    if (!html) return null;

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // 1. Точный URL карточки вида (/page/view/item/XXXX.html)
    const canonicalHref = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
    const taxonUrl = canonicalHref
        ? new URL(canonicalHref, PLANTARIUM_BASE).href
        : refUrl;

    // 2. Фотографии и географические подписи к ним (места находок -> ареал)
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

    // 3. Русскоязычные названия (строго кириллические, без навигации страницы)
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

    // 4. Ключевые признаки (если нет текстового описания в локальной базе и Wikipedia)
    const traits = [];
    doc.querySelectorAll('table tr').forEach((tr) => {
        const cells = tr.querySelectorAll('td, th');
        if (cells.length >= 2) {
            const key = (cells[0].textContent || '').replace(/\s+/g, ' ').trim();
            const val = (cells[1].textContent || '').replace(/\s+/g, ' ').trim();
            if (key && val && key.length < 45 && val.length < 140) {
                traits.push(`${key}: ${val}`);
            }
        }
    });

    // 5. Указания в Красных книгах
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

    const result = {
        taxonUrl,
        photos: filteredPhotos,
        russianNames: [...new Set(russianNames)].slice(0, 4),
        traitsSummary: traits.length > 0 ? `Ключевые признаки (Плантариум): ${traits.join('; ')}.` : '',
        spreadFromLocations,
        redBooks: [...new Set(redBooks)],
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
}
