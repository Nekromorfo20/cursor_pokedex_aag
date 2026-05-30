import { extractIdFromUrl } from "./constants.js";

/**
 * Aplana el árbol de evolución en una lista lineal de especies (orden evolutivo).
 */
export function flattenEvolutionChain(chain) {
  const result = [];

  function walk(node) {
    if (!node) return;
    result.push({
      speciesName: node.species.name,
      speciesUrl: node.species.url,
    });
    if (node.evolves_to?.length) {
      node.evolves_to.forEach(walk);
    }
  }

  walk(chain.chain);
  return result;
}

export function speciesUrlToId(speciesUrl) {
  return extractIdFromUrl(speciesUrl);
}
