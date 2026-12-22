import { LOCAL_DESCRIPTIONS } from '../data/oxytropisDescriptions';
import { normalizeTaxonName } from '../utils/taxonHelpers';

const authorCache = new Map();

export async function fetchTaxonAuthor(scientificName, signal) {
    const cleanName = normalizeTaxonName(scientificName);
    if (!cleanName) return '';

    const local = LOCAL_DESCRIPTIONS[cleanName];
    if (local?.author) return local.author;

    if (authorCache.has(cleanName)) return authorCache.get(cleanName);

    try {
        const host = ['api', 'gbif', 'org'].join('.');
        const apiUrl = new URL(`https://${host}`);
        apiUrl.pathname = ['v1', 'species', 'match'].join('/');
        apiUrl.searchParams.set('name', cleanName);
        apiUrl.searchParams.set('kingdom', 'Plantae');
        apiUrl.searchParams.set('strict', 'true');
        const url = apiUrl.toString();

        const response = await fetch(url, { signal });
        if (!response.ok) return '';

        const data = await response.json();
        let authorship = data.authorship || '';

        if (!authorship && data.scientificName && data.scientificName.startsWith(cleanName)) {
            authorship = data.scientificName.slice(cleanName.length).trim();
        }

        authorCache.set(cleanName, authorship);
        return authorship;
    } catch {
        return '';
    }
}
