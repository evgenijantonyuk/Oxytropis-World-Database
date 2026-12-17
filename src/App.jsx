import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchOxytropisList } from './api/inaturalistApi';
import {
  searchLocalOxytropis,
  getAllLocalOxytropis,
} from './services/oxytropisService.js';
import { getCachedResponse, setCachedResponse } from './utils/apiCache.js';
import SearchAutocomplete from './components/SearchAutocomplete/SearchAutocomplete.jsx';
import PlantCard from './components/PlantCard/PlantCard.jsx';
import PlantModal from './components/PlantModal/PlantModal.jsx';
import { ScrollToTopButton } from './components/ScrollToTopButton/ScrollToTopButton.jsx';
import './App.css';
import { Introduction } from './components/Introduction/Introduction.jsx';

function normalizeLatinKey(name) {
  return (name || '').trim().split(/\s+/).slice(0, 2).join(' ').toLowerCase();
}

const LOCAL_PHOTO_SPECIES = new Set([
  'oxytropis qinghaiensis',
  'oxytropis melanocalyx',
]);

async function hydrateLocalItems(items, signal) {
  const results = [];
  const CONCURRENCY = 4;

  for (let i = 0; i < items.length; i += CONCURRENCY) {
    if (signal?.aborted) break;
    const chunk = items.slice(i, i + CONCURRENCY);

    const hydratedChunk = await Promise.all(
        chunk.map(async (localItem) => {
          const normKey = normalizeLatinKey(localItem.name);
          const cachedTaxon = getCachedResponse(`taxon_name_${normKey}`);
          if (cachedTaxon) {
            return {
              ...cachedTaxon,
              author: cachedTaxon.author || localItem.author,
              localData: localItem.localData,
              matchSnippet: localItem.matchSnippet,
            };
          }

          try {
            const shortEpithet = localItem.name.replace(/^Oxytropis\s+/i, '');
            const res = await fetchOxytropisList(shortEpithet, 1, signal);
            const exact = (res.results || []).find(
                (r) => normalizeLatinKey(r.name) === normKey
            );
            if (exact) {
              setCachedResponse(`taxon_name_${normKey}`, exact);
              return {
                ...exact,
                author: exact.author || localItem.author,
                localData: localItem.localData,
                matchSnippet: localItem.matchSnippet,
              };
            }
            return localItem;
          } catch {
            return localItem;
          }
        })
    );

    results.push(...hydratedChunk);
  }

  return results;
}

export default function App() {
  const [speciesInput, setSpeciesInput] = useState('');
  const [activeSpecies, setActiveSpecies] = useState('');
  const [plants, setPlants] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [hasMorePages, setHasMorePages] = useState(false);
  const [onlyWithPhotos, setOnlyWithPhotos] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const [selectedPlant, setSelectedPlant] = useState(null);

  const uniqueLocalRef = useRef([]);
  const localAppendedRef = useRef(false);
  const remoteTotalRef = useRef(0);

  const executeSearch = useCallback(async (query, signal) => {
    const trimmed = query.trim();
    setLoading(true);
    setError(null);
    setPage(1);
    setActiveSpecies(trimmed);
    setHasMorePages(false);
    localAppendedRef.current = false;

    try {
      if (!trimmed) {
        const result = await fetchOxytropisList('', 1, signal);
        const remoteResults = result.results || [];
        const remoteTotal = result.total_results || 0;
        remoteTotalRef.current = remoteTotal;

        remoteResults.forEach((item) => {
          const key = normalizeLatinKey(item.name);
          if (key) {
            setCachedResponse(`taxon_name_${key}`, item);
          }
        });

        const allLocal = getAllLocalOxytropis();
        const firstPageKeys = new Set(
            remoteResults.map((p) => normalizeLatinKey(p.name))
        );

        const missingInFirstPage = allLocal.filter(
            (item) => !firstPageKeys.has(normalizeLatinKey(item.name))
        );

        uniqueLocalRef.current = missingInFirstPage;

        if (remoteResults.length >= remoteTotal) {
          const merged = [...remoteResults, ...missingInFirstPage];
          setPlants(merged);
          setTotalResults(merged.length);
          localAppendedRef.current = true;
          setHasMorePages(false);
        } else {
          setPlants(remoteResults);
          setTotalResults(Math.max(remoteTotal, allLocal.length));
          setHasMorePages(remoteResults.length > 0 && remoteResults.length < remoteTotal);
        }

        return;
      }

      const localMatches = searchLocalOxytropis(trimmed);
      const hasCyrillic = /[а-яё]/i.test(trimmed);

      let remoteResults = [];
      let remoteTotal = 0;

      if (!hasCyrillic) {
        const result = await fetchOxytropisList(trimmed, 1, signal);
        remoteResults = result.results || [];
        remoteTotal = result.total_results || 0;
        remoteTotalRef.current = remoteTotal;

        remoteResults.forEach((item) => {
          const key = normalizeLatinKey(item.name);
          if (key) {
            setCachedResponse(`taxon_name_${key}`, item);
          }
        });
      } else {
        remoteTotalRef.current = 0;
      }

      const remoteKeys = new Set(
          remoteResults.map((p) => normalizeLatinKey(p.name))
      );
      const missingLocal = localMatches.filter(
          (p) => !remoteKeys.has(normalizeLatinKey(p.name))
      );

      const initialMerged = [...missingLocal, ...remoteResults];
      const seenInitial = new Set();
      const uniqueInitial = [];
      for (const item of initialMerged) {
        const key = normalizeLatinKey(item.name);
        if (seenInitial.has(key)) continue;
        seenInitial.add(key);
        uniqueInitial.push(item);
      }

      const totalFound = Math.max(
          remoteTotal + missingLocal.length,
          uniqueInitial.length
      );

      setPlants(uniqueInitial);
      setTotalResults(totalFound);
      setHasMorePages(!hasCyrillic && remoteResults.length > 0 && remoteResults.length < remoteTotal);
      setLoading(false);

      if (missingLocal.length > 0) {
        const hydratedLocal = await hydrateLocalItems(missingLocal, signal);
        if (signal?.aborted) return;

        const hydratedMap = new Map(
            hydratedLocal.map((item) => [normalizeLatinKey(item.name), item])
        );

        setPlants((prev) =>
            prev.map((item) => hydratedMap.get(normalizeLatinKey(item.name)) || item)
        );
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    executeSearch('', controller.signal);
    return () => controller.abort();
  }, [executeSearch]);

  const handleClearSearch = () => {
    setSpeciesInput('');
    if (activeSpecies.trim()) {
      executeSearch('');
    }
  };

  const handleSelectSuggestion = (shortName) => {
    setSpeciesInput(shortName);
    executeSearch(shortName);
  };

  const handleSelectPlant = useCallback((plant) => {
    if (plant?.id && !String(plant.id).startsWith('local-')) {
      const existingDetail = getCachedResponse(`taxon_detail_${plant.id}`);
      if (existingDetail) {
        setSelectedPlant({ ...plant, ...existingDetail });
        return;
      }
    }
    setSelectedPlant(plant);
  }, []);

  const handleLoadMore = async () => {
    const hasCyrillic = /[а-яё]/i.test(activeSpecies.trim());
    if (hasCyrillic || loadingMore) return;

    const nextPage = page + 1;
    setLoadingMore(true);
    setError(null);

    try {
      const result = await fetchOxytropisList(activeSpecies, nextPage);
      const newItems = result.results || [];
      const remoteTotal = result.total_results || remoteTotalRef.current;
      const perPage = result.per_page || 28;

      newItems.forEach((item) => {
        const key = normalizeLatinKey(item.name);
        if (key) {
          setCachedResponse(`taxon_name_${key}`, item);
        }
      });

      const existingKeys = new Set(
          plants.map((item) => normalizeLatinKey(item.name))
      );
      const uniqueNew = newItems.filter(
          (item) => !existingKeys.has(normalizeLatinKey(item.name))
      );
      const updated = [...plants, ...uniqueNew];

      const reachedEnd =
          newItems.length === 0 ||
          newItems.length < perPage ||
          nextPage * perPage >= remoteTotal;

      if (!activeSpecies.trim() && !localAppendedRef.current && reachedEnd) {
        const updatedKeys = new Set(
            updated.map((item) => normalizeLatinKey(item.name))
        );
        const remainingLocal = uniqueLocalRef.current.filter(
            (item) => !updatedKeys.has(normalizeLatinKey(item.name))
        );
        const finalList = [...updated, ...remainingLocal];
        localAppendedRef.current = true;
        setPlants(finalList);
        setTotalResults(finalList.length);
        setHasMorePages(false);
      } else {
        setPlants(updated);
        setHasMorePages(!reachedEnd);
        if (reachedEnd) {
          setTotalResults(updated.length);
        } else if (updated.length > totalResults) {
          setTotalResults(updated.length);
        }
      }

      setPage(nextPage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingMore(false);
    }
  };

  const visiblePlants = onlyWithPhotos
      ? plants.filter(
          (plant) =>
              Boolean(plant.default_photo?.medium_url) ||
              LOCAL_PHOTO_SPECIES.has(normalizeLatinKey(plant.name))
      )
      : plants;

  return (
      <div className="container">
        <h1>🌿 Род Oxytropis DC (Остролодочник)</h1>

        <Introduction />

        <SearchAutocomplete
            value={speciesInput}
            onChange={setSpeciesInput}
            onSubmit={() => executeSearch(speciesInput)}
            onSelectSuggestion={handleSelectSuggestion}
            onClear={handleClearSearch}
            loading={loading}
        />

        <div className="toolbar">
          {!loading && totalResults > 0 ? (
              <p className="results-counter">
                Показано {visiblePlants.length} из{' '}
                {totalResults.toLocaleString('ru-RU')} видов рода Oxytropis
              </p>
          ) : (
              <span />
          )}

          <label className="photo-filter-label">
            <input
                type="checkbox"
                checked={onlyWithPhotos}
                onChange={(e) => setOnlyWithPhotos(e.target.checked)}
            />
            <span>Только с фото</span>
          </label>
        </div>

        {error && <p className="error">{error}</p>}

        <div className="grid">
          {visiblePlants.map((plant) => (
              <PlantCard
                  key={plant.id}
                  plant={plant}
                  onSelect={handleSelectPlant}
              />
          ))}
        </div>

        {!loading && visiblePlants.length === 0 && (
            <p>
              {onlyWithPhotos && plants.length > 0
                  ? 'На текущей странице нет видов с фотографиями. Нажмите «Загрузить ещё» или снимите фильтр.'
                  : 'Виды рода Oxytropis не найдены.'}
            </p>
        )}

        {!loading && hasMorePages && (
            <div className="load-more-wrapper">
              <button
                  className="load-more-btn"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
              >
                {loadingMore ? 'Загрузка...' : 'Загрузить ещё'}
              </button>
            </div>
        )}

        <PlantModal
            plant={selectedPlant}
            onClose={() => setSelectedPlant(null)}
        />
        <ScrollToTopButton threshold={400} />
      </div>
  );
}
