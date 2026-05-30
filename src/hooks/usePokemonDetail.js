import { useEffect, useState } from "react";
import {
  fetchEvolutionChain,
  fetchPokemon,
  fetchPokemonSpecies,
  getAbilityDescriptionEs,
  getSpanishFlavorText,
  getTotalStats,
  NetworkError,
  NotFoundError,
  resolveSpeciesPokemonId,
} from "../api/pokeapi.js";
import { flattenEvolutionChain } from "../utils/evolution.js";

export function usePokemonDetail(pokemonId) {
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [description, setDescription] = useState("");
  const [abilities, setAbilities] = useState([]);
  const [evolutionNodes, setEvolutionNodes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!pokemonId) return;

    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      setPokemon(null);

      try {
        const data = await fetchPokemon(pokemonId);
        if (cancelled) return;
        setPokemon(data);

        const speciesData = await fetchPokemonSpecies(data.species.url);
        if (cancelled) return;
        setSpecies(speciesData);
        setDescription(getSpanishFlavorText(speciesData));

        const abilityDetails = await Promise.all(
          data.abilities.map(async (slot) => {
            const desc = await getAbilityDescriptionEs(slot.ability.url);
            return {
              name: slot.ability.name,
              label: slot.is_hidden
                ? "HABILIDAD OCULTA"
                : "HABILIDAD PRINCIPAL",
              isHidden: slot.is_hidden,
              description:
                desc ||
                (slot.is_hidden
                  ? "Habilidad oculta de este Pokémon."
                  : "Habilidad principal de este Pokémon."),
            };
          })
        );
        if (cancelled) return;
        setAbilities(abilityDetails);

        if (speciesData.evolution_chain?.url) {
          const chainData = await fetchEvolutionChain(
            speciesData.evolution_chain.url
          );
          const flat = flattenEvolutionChain(chainData);
          const nodes = await Promise.all(
            flat.map(async (node) => {
              const id = await resolveSpeciesPokemonId(node.speciesName);
              return {
                speciesName: node.speciesName,
                id,
              };
            })
          );
          if (!cancelled) {
            setEvolutionNodes(nodes.filter((n) => n.id));
          }
        } else {
          setEvolutionNodes([]);
        }
      } catch (err) {
        if (!cancelled) {
          if (err instanceof NotFoundError) {
            setError("Pokémon no encontrado.");
          } else if (err instanceof NetworkError) {
            setError(err.message);
          } else {
            setError("No se pudo cargar el detalle.");
          }
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [pokemonId]);

  const totalStats = pokemon ? getTotalStats(pokemon) : 0;

  return {
    pokemon,
    species,
    description,
    abilities,
    evolutionNodes,
    totalStats,
    isLoading,
    error,
  };
}
