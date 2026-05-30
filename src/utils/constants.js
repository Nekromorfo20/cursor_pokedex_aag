export const POKEAPI_BASE = "https://pokeapi.co/api/v2";
export const ARTWORK_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

export const PAGE_SIZE = 20;

export const STORAGE_KEYS = {
  favorites: "pokedex-lab-favorites",
  theme: "pokedex-lab-theme",
};

export const TYPE_LABELS = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  electric: "Eléctrico",
  grass: "Planta",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psíquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragón",
  dark: "Siniestro",
  steel: "Acero",
  fairy: "Hada",
};

export const POKEMON_TYPES = Object.keys(TYPE_LABELS);

export const STAT_LABELS = {
  hp: "HP",
  attack: "ATAQUE",
  defense: "DEFENSA",
  "special-attack": "AT. ESP.",
  "special-defense": "DEF. ESP.",
  speed: "VELOCIDAD",
};

export const STAT_ORDER = [
  "hp",
  "attack",
  "defense",
  "special-attack",
  "special-defense",
  "speed",
];

export const GENERATIONS = [
  { id: 1, name: "Generación I", region: "Kanto" },
  { id: 2, name: "Generación II", region: "Johto" },
  { id: 3, name: "Generación III", region: "Hoenn" },
  { id: 4, name: "Generación IV", region: "Sinnoh" },
  { id: 5, name: "Generación V", region: "Teselia" },
  { id: 6, name: "Generación VI", region: "Kalos" },
  { id: 7, name: "Generación VII", region: "Alola" },
  { id: 8, name: "Generación VIII", region: "Galar" },
  { id: 9, name: "Generación IX", region: "Paldea" },
];

export function getOfficialArtworkUrl(id) {
  return `${ARTWORK_BASE}/${id}.png`;
}

export function formatPokemonId(id) {
  return `#${String(id).padStart(3, "0")}`;
}

export function capitalizeName(name) {
  if (!name) return "";
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function extractIdFromUrl(url) {
  const parts = url.split("/").filter(Boolean);
  return Number.parseInt(parts[parts.length - 1], 10);
}
