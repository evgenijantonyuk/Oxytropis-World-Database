// Vite соберет карту всех существующих файлов при сборке проекта
const imageModules = import.meta.glob('/public/images/*.{webp,jpg,jpeg,png}', {
    eager: true,
    query: '?url',
    import: 'default',
});

// Создаем словарь: { "Oxytropis_campanulata": "/Oxytropis-World-Database/images/Oxytropis_campanulata.webp" }
const localImagesMap = {};

for (const [path, url] of Object.entries(imageModules)) {
    const fileName = path.split('/').pop(); // например, "Oxytropis_campanulata.webp"
    const baseName = fileName.replace(/\.[^.]+$/, ''); // "Oxytropis_campanulata"
    localImagesMap[baseName] = url;
}

export function getLocalImageUrl(plantName) {
    if (!plantName) return null;
    const cleanName = plantName.trim().split(/\s+/).slice(0, 2).join('_');
    return localImagesMap[cleanName] || null;
}
