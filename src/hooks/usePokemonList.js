import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchGeneration,
  fetchPokemon,
  fetchPokemonList,
  fetchType,
  mapListResults,
  NetworkError,
} from "../api/pokeapi.js";
import { PAGE_SIZE } from "../utils/constants.js";
import { extractIdFromUrl } from "../utils/constants.js";

async function loadPokemonDetailsBatch(items) {
  const results = await Promise.all(
    items.map(async (item) => {
      try {
        return await fetchPokemon(item.id ?? item.name);
      } catch {
        return null;
      }
    })
  );
  return results.filter(Boolean);
}

export function usePokemonList({ typeFilter, generationFilter }) {
  const [pokemon, setPokemon] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const offsetRef = useRef(0);
  const allIdsRef = useRef([]);
  const modeRef = useRef("default");

  const reset = useCallback(() => {
    offsetRef.current = 0;
    allIdsRef.current = [];
    setPokemon([]);
    setHasMore(true);
    setError(null);
  }, []);

  const loadDefaultPage = useCallback(async () => {
    const data = await fetchPokemonList(offsetRef.current, PAGE_SIZE);
    const items = mapListResults(data.results);
    const details = await loadPokemonDetailsBatch(items);
    setPokemon((prev) => [...prev, ...details]);
    setTotalCount(data.count);
    offsetRef.current += PAGE_SIZE;
    setHasMore(data.next !== null);
  }, []);

  const loadFilteredPage = useCallback(async () => {
    const start = offsetRef.current;
    const chunk = allIdsRef.current.slice(start, start + PAGE_SIZE);
    if (chunk.length === 0) {
      setHasMore(false);
      return;
    }
    const details = await loadPokemonDetailsBatch(
      chunk.map((nameOrId) =>
        typeof nameOrId === "string" ? { name: nameOrId } : { id: nameOrId }
      )
    );
    setPokemon((prev) => [...prev, ...details]);
    offsetRef.current += PAGE_SIZE;
    setHasMore(offsetRef.current < allIdsRef.current.length);
  }, []);

  const initFilter = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    reset();

    try {
      if (typeFilter) {
        modeRef.current = "filter";
        const typeData = await fetchType(typeFilter);
        const ids = typeData.pokemon.map((p) => extractIdFromUrl(p.pokemon.url));
        allIdsRef.current = ids;
        setTotalCount(ids.length);
      } else if (generationFilter) {
        modeRef.current = "filter";
        const genData = await fetchGeneration(generationFilter);
        const names = genData.pokemon_species.map((s) => s.name);
        allIdsRef.current = names;
        setTotalCount(names.length);
      } else {
        modeRef.current = "default";
        setTotalCount(0);
      }

      offsetRef.current = 0;
      if (modeRef.current === "default") {
        await loadDefaultPage();
      } else {
        await loadFilteredPage();
      }
    } catch (err) {
      setError(
        err instanceof NetworkError
          ? err.message
          : "No se pudo cargar el listado."
      );
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  }, [typeFilter, generationFilter, reset, loadDefaultPage, loadFilteredPage]);

  useEffect(() => {
    initFilter();
  }, [initFilter]);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    setError(null);
    try {
      if (modeRef.current === "default") {
        await loadDefaultPage();
      } else {
        await loadFilteredPage();
      }
    } catch (err) {
      setError(
        err instanceof NetworkError
          ? err.message
          : "Error al cargar más Pokémon."
      );
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, hasMore, loadDefaultPage, loadFilteredPage]);

  return {
    pokemon,
    totalCount,
    isLoading,
    error,
    hasMore,
    loadMore,
    refresh: initFilter,
  };
}
