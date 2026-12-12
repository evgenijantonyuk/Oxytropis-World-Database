import './PlantModal.css';

import { useState, useEffect, useRef } from 'react';
import {
    getLocalDescription,
    fetchAnyOxytropisDescription,
    resolveBookSource,
} from '../../data/oxytropisDescriptions.js';
import { fetchTaxonPhotos } from '../../api/inaturalistApi';

const LOCAL_EXTENSIONS = ['webp', 'jpg', 'jpeg', 'png'];

function stripHtml(html) {
    if (!html) return '';
    return html.replace(/<[^>]*>?/gm, '');
}

export default function PlantModal({ plant, onClose }) {
    const [galleryPhotos, setGalleryPhotos] = useState([]);
    const [activePhotoIndex, setActivePhotoIndex] = useState(0);
    const [isPhotoZoomed, setIsPhotoZoomed] = useState(false);

    const [zoomScale, setZoomScale] = useState(1);
    const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [hasDragged, setHasDragged] = useState(false);

    const lightboxRef = useRef(null);

    const [loadingDetails, setLoadingDetails] = useState(false);
    const [author, setAuthor] = useState('');
    const [description, setDescription] = useState('');
    const [sourceLabel, setSourceLabel] = useState('');
    const [wikiUrl, setWikiUrl] = useState('');
    const [eco, setEco] = useState('');
    const [spreadGeneral, setSpreadGeneral] = useState('');
    const [resolvedBookUrl, setResolvedBookUrl] = useState('');

    const resetZoomState = () => {
        setZoomScale(1);
        setPanOffset({ x: 0, y: 0 });
        setIsDragging(false);
        setHasDragged(false);
    };

    const closeLightbox = () => {
        setIsPhotoZoomed(false);
        resetZoomState();
    };

    useEffect(() => {
        if (!plant) return;

        const controller = new AbortController();
        let ignore = false;

        setLoadingDetails(true);
        setActivePhotoIndex(0);
        closeLightbox();

        const localEntry = getLocalDescription(plant.name);
        const initialRuSummary = stripHtml(plant.wikipedia_summary);

        if (localEntry) {
            setAuthor(localEntry.author || '');
            setDescription(localEntry.text);
            setSourceLabel(localEntry.source);
            setEco(localEntry.eco || '');
            setSpreadGeneral(localEntry.spreadGeneral || '');
        } else if (initialRuSummary) {
            setAuthor('');
            setDescription(initialRuSummary);
            setSourceLabel('Википедия (на русском языке)');
            setEco('');
            setSpreadGeneral('');
        } else {
            setAuthor('');
            setDescription('');
            setSourceLabel('');
            setEco('');
            setSpreadGeneral('');
        }

        setWikiUrl(plant.wikipedia_url || '');

        const baseUrl = import.meta.env.BASE_URL || '/';
        const cleanName = plant.name.trim().split(/\s+/).slice(0, 2).join('_');

        const initialApiPhoto = plant.default_photo
            ? [
                  {
                      id: plant.default_photo.id || 'default',
                      large:
                          plant.default_photo.large_url ||
                          plant.default_photo.medium_url,
                      thumb:
                          plant.default_photo.square_url ||
                          plant.default_photo.medium_url,
                  },
              ]
            : [];

        const findLocalImage = async () => {
            const candidates = [
                ...(localEntry?.image ? [localEntry.image] : []),
                ...LOCAL_EXTENSIONS.map((ext) => `${baseUrl}images/${cleanName}.${ext}`),
            ];

            for (const candidateUrl of candidates) {
                const exists = await new Promise((resolve) => {
                    const img = new Image();
                    img.onload = () => resolve(true);
                    img.onerror = () => resolve(false);
                    img.src = candidateUrl;
                });
                if (exists) return candidateUrl;
            }
            return null;
        };

        setGalleryPhotos(initialApiPhoto);

        async function loadDetails() {
            try {
                const [localUrl, photos, descData] = await Promise.all([
                    findLocalImage(),
                    fetchTaxonPhotos(plant.id, controller.signal),
                    fetchAnyOxytropisDescription(plant, controller.signal),
                ]);

                if (ignore) return;

                const apiPhotos = photos.length > 0 ? photos : initialApiPhoto;
                const localPhotoList = localUrl
                    ? [{ id: 'local-photo', large: localUrl, thumb: localUrl }]
                    : [];

                setGalleryPhotos([...localPhotoList, ...apiPhotos]);

                if (descData) {
                    if (descData.author) setAuthor(descData.author);
                    if (descData.text) setDescription(descData.text);
                    if (descData.source) setSourceLabel(descData.source);
                    setEco(descData.eco || '');
                    setSpreadGeneral(descData.spreadGeneral || '');
                    if (descData.url) setWikiUrl(descData.url);
                }
            } catch {
                // При отмене или сетевой ошибке оставляем базовые данные
            } finally {
                if (!ignore) setLoadingDetails(false);
            }
        }

        loadDetails();

        return () => {
            ignore = true;
            controller.abort();
        };
    }, [plant]);

    const isArcticFlora = /арктическая флора ссср/i.test(sourceLabel);
    const bookSource = isArcticFlora ? null : resolveBookSource(sourceLabel);

    useEffect(() => {
        let ignore = false;

        if (!bookSource?.url) {
            setResolvedBookUrl('');
            return;
        }

        const isLocalBook = bookSource.url.includes('assets/books/');

        if (!isLocalBook) {
            setResolvedBookUrl(bookSource.url);
            return;
        }

        fetch(bookSource.url, { method: 'HEAD' })
            .then((res) => {
                if (ignore) return;
                const contentType = res.headers.get('content-type') || '';
                if (res.ok && !contentType.includes('text/html')) {
                    setResolvedBookUrl(bookSource.url);
                } else {
                    setResolvedBookUrl('');
                }
            })
            .catch(() => {
                if (!ignore) setResolvedBookUrl('');
            });

        return () => {
            ignore = true;
        };
    }, [bookSource]);

    useEffect(() => {
        if (!plant) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                if (isPhotoZoomed) {
                    closeLightbox();
                } else {
                    onClose();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [plant, isPhotoZoomed, onClose]);

    const handleZoomChange = (delta) => {
        setZoomScale((prev) => {
            const next = Math.min(Math.max(prev + delta, 1), 4);
            if (next === 1) setPanOffset({ x: 0, y: 0 });
            return next;
        });
    };

    useEffect(() => {
        const el = lightboxRef.current;
        if (!el || !isPhotoZoomed) return;

        const onWheel = (e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.35 : -0.35;
            handleZoomChange(delta);
        };

        el.addEventListener('wheel', onWheel, { passive: false });
        return () => el.removeEventListener('wheel', onWheel);
    }, [isPhotoZoomed]);

    const handleMouseDown = (e) => {
        if (zoomScale <= 1) return;
        e.preventDefault();
        setIsDragging(true);
        setHasDragged(false);
        setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    };

    const handleMouseMove = (e) => {
        if (!isDragging || zoomScale <= 1) return;
        setHasDragged(true);
        setPanOffset({
            x: e.clientX - dragStart.x,
            y: e.clientY - dragStart.y,
        });
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleLightboxImageClick = (e) => {
        e.stopPropagation();
        if (hasDragged) {
            setHasDragged(false);
            return;
        }
        if (zoomScale === 1) {
            setZoomScale(2.2);
        } else {
            resetZoomState();
        }
    };

    if (!plant) return null;

    const currentPhoto = galleryPhotos[activePhotoIndex];

    return (
        <>
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <button
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Закрыть"
                    >
                        ✕
                    </button>

                    {currentPhoto ? (
                        <div className="gallery-wrapper">
                            <div
                                className="modal-image-container"
                                onClick={() => {
                                    resetZoomState();
                                    setIsPhotoZoomed(true);
                                }}
                                title="Нажмите, чтобы открыть и увеличить фото"
                            >
                                <img
                                    className="modal-image"
                                    src={currentPhoto.large}
                                    alt={plant.name}
                                />
                                <span className="zoom-hint">🔍 Увеличить</span>
                            </div>

                            {galleryPhotos.length > 1 && (
                                <div className="gallery-thumbs">
                                    {galleryPhotos.map((photo, index) => (
                                        <button
                                            key={photo.id}
                                            type="button"
                                            className={`thumb-btn ${
                                                index === activePhotoIndex ? 'active' : ''
                                            }`}
                                            onClick={() => {
                                                setActivePhotoIndex(index);
                                                closeLightbox();
                                            }}
                                        >
                                            <img src={photo.thumb} alt={`Фото ${index + 1}`} />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="modal-no-image">Фотография отсутствует</div>
                    )}

                    <div className="modal-body">
                        <h2 className="modal-latin">
                            {plant.name}
                            {author && (
                                <span
                                    className="taxon-author"
                                    style={{ fontStyle: 'normal', fontWeight: 'normal' }}
                                >
                                    {' '}
                                    {author}
                                </span>
                            )}
                        </h2>

                        {plant.extinct && (
                            <div className="modal-meta">
                                <span className="badge badge-danger">Вымерший вид</span>
                            </div>
                        )}

                        {sourceLabel && (
                            resolvedBookUrl ? (
                                <a
                                    href={resolvedBookUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="local-notice local-notice-link"
                                    title={bookSource?.citation || ''}
                                >
                                    📚 Источник: {sourceLabel}
                                </a>
                            ) : (
                                <span
                                    className="local-notice local-notice-static"
                                    title={bookSource?.citation || ''}
                                >
                                    📚 Источник: {sourceLabel}
                                </span>
                            )
                        )}

                        {loadingDetails && !description ? (
                            <p className="modal-description">Загрузка описания...</p>
                        ) : (
                            <p className="modal-description">
                                {description || 'Описание для этого вида пока отсутствует.'}
                            </p>
                        )}

                        {eco && (
                            <div className="modal-section">
                                <h4 className="modal-section-title">🌱 Местообитание</h4>
                                <p>{eco}</p>
                            </div>
                        )}

                        {spreadGeneral && (
                            <div className="modal-section">
                                <h4 className="modal-section-title">🗺 Распространение</h4>
                                <p>{spreadGeneral}</p>
                            </div>
                        )}

                        {wikiUrl && (
                            <a
                                href={wikiUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="wiki-link"
                            >
                                Перейти в Wikipedia →
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {currentPhoto && isPhotoZoomed && (
                <div
                    ref={lightboxRef}
                    className="lightbox-overlay"
                    onClick={closeLightbox}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                >
                    <div
                        className="lightbox-controls"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="lightbox-ctrl-btn"
                            onClick={() => handleZoomChange(-0.4)}
                            disabled={zoomScale <= 1}
                            title="Уменьшить"
                        >
                            −
                        </button>
                        <span className="lightbox-zoom-level">
                            {Math.round(zoomScale * 100)}%
                        </span>
                        <button
                            type="button"
                            className="lightbox-ctrl-btn"
                            onClick={() => handleZoomChange(0.4)}
                            disabled={zoomScale >= 4}
                            title="Увеличить"
                        >
                            +
                        </button>
                        {zoomScale > 1 && (
                            <button
                                type="button"
                                className="lightbox-ctrl-btn"
                                onClick={resetZoomState}
                                title="Сбросить масштаб"
                            >
                                1:1
                            </button>
                        )}
                    </div>

                    <button
                        className="lightbox-close"
                        onClick={closeLightbox}
                        aria-label="Свернуть фото"
                    >
                        ✕
                    </button>

                    <img
                        className={`lightbox-image ${zoomScale > 1 ? 'zoomed' : ''} ${
                            isDragging ? 'dragging' : ''
                        }`}
                        src={currentPhoto.large}
                        alt={plant.name}
                        draggable={false}
                        style={{
                            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomScale})`,
                        }}
                        onMouseDown={handleMouseDown}
                        onClick={handleLightboxImageClick}
                    />

                    <span className="lightbox-caption">
                        {plant.name}
                        {author ? ` ${author}` : ''} — клик или колёсико мыши для масштаба
                    </span>
                </div>
            )}
        </>
    );
}
