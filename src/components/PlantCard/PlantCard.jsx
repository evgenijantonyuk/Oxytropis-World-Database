import './PlantCard.css';

import { useState, useEffect } from 'react';
import {
    getLocalDescription,
    fetchTaxonAuthor,
} from '../../data/oxytropisDescriptions.js';

const imageModules = import.meta.glob('/public/images/*.{webp,jpg,jpeg,png}', {
    eager: true,
    query: '?url',
    import: 'default',
});

const localImagesMap = {};
for (const [path, url] of Object.entries(imageModules)) {
    const fileName = path.split('/').pop();
    const baseName = fileName.replace(/\.[^.]+$/, '');
    localImagesMap[baseName] = url;
}

function getLocalImageUrl(name) {
    if (!name) return null;
    const cleanName = name.trim().split(/\s+/).slice(0, 2).join('_');
    return localImagesMap[cleanName] || null;
}

function stripHtml(html) {
    if (!html) return '';
    return html.replace(/<[^>]*>?/gm, '');
}

export default function PlantCard({ plant, onSelect }) {
    const localEntry = getLocalDescription(plant.name);
    const localImageUrl =
        getLocalImageUrl(plant.name) ||
        (localEntry?.image?.startsWith('http') ? localEntry.image : null);

    const apiPhotoUrl = plant.default_photo?.medium_url;

    const allSources = [localImageUrl, apiPhotoUrl].filter(Boolean);

    const [attemptIndex, setAttemptIndex] = useState(0);

    useEffect(() => {
        setAttemptIndex(0);
    }, [plant.name]);

    const currentSrc = allSources[attemptIndex] || null;

    const description = localEntry
        ? localEntry.text
        : stripHtml(plant.wikipedia_summary);

    const [author, setAuthor] = useState(localEntry?.author || plant.author || '');

    useEffect(() => {
        if (localEntry?.author) {
            setAuthor(localEntry.author);
            return;
        }
        if (plant.author) {
            setAuthor(plant.author);
            return;
        }

        const controller = new AbortController();
        fetchTaxonAuthor(plant.name, controller.signal).then((fetchedAuthor) => {
            if (fetchedAuthor) {
                setAuthor(fetchedAuthor);
            }
        });

        return () => controller.abort();
    }, [plant.name, plant.author, localEntry]);

    const handleImageError = () => {
        setAttemptIndex((prev) => prev + 1);
    };

    return (
        <div className="card clickable" onClick={() => onSelect(plant)}>
            {currentSrc ? (
                <img
                    src={currentSrc}
                    alt={plant.name}
                    onError={handleImageError}
                />
            ) : (
                <div className="no-image" style={{ display: 'flex' }}>
                    Нет фото
                </div>
            )}

            <div className="card-body">
                <h3 className="latin">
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
                </h3>

                {description && <p className="description">{description}</p>}

                <div className="card-footer">
                    <button
                        type="button"
                        className="desc-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            onSelect(plant);
                        }}
                    >
                        Описание
                    </button>
                </div>
            </div>
        </div>
    );
}
