import { POKEAPI_BASE, PAGE_SIZE } from "../utils/constants.js";
import { extractIdFromUrl } from "../utils/constants.js";

const TIMEOUT_MS = 15000;

export class NetworkError extends Error {
  constructor(message = "Error de red. Comprueba tu conexión.") {
    super(message);
    this.name = "NetworkError";
  }
}

export class NotFoundError extends Error {
  constructor(message = "Pokémon no encontrado.") {
    super(message);
    this.name = "NotFoundError";
  }
}

export class ApiError extends Error {
  constructor(message = "Error al obtener datos de la API.") {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (response.status === 404) {
      throw new NotFoundError();
    }
    if (!response.ok) {
      throw new ApiError(`Error ${response.status} al consultar la API.`);
    }
    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof NotFoundError || error instanceof ApiError) {
      throw error;
    }
    if (error.name === "AbortError") {
      throw new NetworkError("La solicitud tardó demasiado.");
    }
    throw new NetworkError();
  }
}

export async function fetchPokemonList(offset = 0, limit = PAGE_SIZE) {
  return fetchJson(`${POKEAPI_BASE}/pokemon?offset=${offset}&limit=${limit}`);
}

export async function fetchPokemon(idOrName) {
  const query = String(idOrName).trim().toLowerCase();
  return fetchJson(`${POKEAPI_BASE}/pokemon/${encodeURIComponent(query)}`);
}

export async function fetchPokemonSpecies(speciesUrl) {
  return fetchJson(speciesUrl);
}

export async function fetchEvolutionChain(evolutionChainUrl) {
  return fetchJson(evolutionChainUrl);
}

export async function fetchType(typeName) {
  return fetchJson(`${POKEAPI_BASE}/type/${typeName.toLowerCase()}`);
}

export async function fetchGeneration(generationId) {
  return fetchJson(`${POKEAPI_BASE}/generation/${generationId}`);
}

export async function fetchAbility(abilityUrl) {
  return fetchJson(abilityUrl);
}

export function getSpanishFlavorText(species) {
  const entries = species.flavor_text_entries ?? [];
  const es = entries.find((e) => e.language.name === "es");
  const en = entries.find((e) => e.language.name === "en");
  const text = (es ?? en)?.flavor_text ?? "";
  return text.replace(/\f/g, " ").replace(/\n/g, " ").trim();
}

export async function getAbilityDescriptionEs(abilityUrl) {
  try {
    const ability = await fetchAbility(abilityUrl);
    const entries = ability.flavor_text_entries ?? [];
    const es = entries.find((e) => e.language.name === "es");
    const en = entries.find((e) => e.language.name === "en");
    return (es ?? en)?.flavor_text?.replace(/\n/g, " ") ?? "";
  } catch {
    return "";
  }
}

export function mapListResults(results) {
  return results.map((item) => ({
    name: item.name,
    url: item.url,
    id: extractIdFromUrl(item.url),
  }));
}

export function getHpFromPokemon(pokemon) {
  const hp = pokemon.stats?.find((s) => s.stat.name === "hp");
  return hp?.base_stat ?? 0;
}

export function getTotalStats(pokemon) {
  return (pokemon.stats ?? []).reduce((sum, s) => sum + s.base_stat, 0);
}

export async function resolveSpeciesPokemonId(speciesName) {
  const species = await fetchJson(`${POKEAPI_BASE}/pokemon-species/${speciesName}`);
  const defaultVariety = species.varieties?.find((v) => v.is_default);
  if (defaultVariety?.pokemon?.url) {
    return extractIdFromUrl(defaultVariety.pokemon.url);
  }
  return null;
}
