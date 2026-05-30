import { useEffect, useState } from "react";
import { fetchPokemon, NetworkError } from "../api/pokeapi.js";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { SideNav } from "../components/layout/SideNav.jsx";
import { FooterBar } from "../components/layout/FooterBar.jsx";
import { PokemonCard } from "../components/explorer/PokemonCard.jsx";
import { Spinner } from "../components/shared/Spinner.jsx";
import { ErrorMessage } from "../components/shared/ErrorMessage.jsx";

export function FavoritesPage({
  onSelectPokemon,
  onTypeFilter,
  onOpenAdvancedFilters,
}) {
  const { favorites } = useFavorites();
  const [pokemon, setPokemon] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (favorites.length === 0) {
        setPokemon([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const results = await Promise.all(
          favorites.map((id) => fetchPokemon(id))
        );
        if (!cancelled) {
          setPokemon(results);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof NetworkError
              ? err.message
              : "No se pudieron cargar los favoritos."
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [favorites]);

  return (
    <>
      <div className="explorer-page__body">
        <SideNav
          onTypeFilter={onTypeFilter}
          onOpenAdvancedFilters={onOpenAdvancedFilters}
        />
        <main className="favorites-page__main">
          <div className="favorites-page__container">
            <header className="page-header">
              <div>
                <h1 className="page-header__title">Mi Pokéball</h1>
                <p className="page-header__subtitle">
                  Pokémon guardados en tu colección personal.
                </p>
              </div>
              <div className="page-header__status">
                <span className="material-symbols-outlined page-header__status-icon">
                  capture
                </span>
                <span>{favorites.length} EN LA POKEBALL</span>
              </div>
            </header>

            <ErrorMessage message={error} />

            {isLoading ? (
              <Spinner label="CARGANDO FAVORITOS..." />
            ) : null}

            {!isLoading && favorites.length === 0 ? (
              <p className="empty-state">
                Aún no has guardado ningún Pokémon. Pulsa el icono de la
                Pokéball en una tarjeta para añadirlo.
              </p>
            ) : null}

            <div className="pokemon-grid">
              {pokemon.map((p) => (
                <PokemonCard
                  key={p.id}
                  pokemon={p}
                  onSelect={onSelectPokemon}
                />
              ))}
            </div>
          </div>
        </main>
      </div>
      <FooterBar />
    </>
  );
}
