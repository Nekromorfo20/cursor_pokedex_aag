import { useState } from "react";
import { useTheme } from "../../context/ThemeContext.jsx";
import { useFavorites } from "../../context/FavoritesContext.jsx";
import { fetchPokemon, NotFoundError, NetworkError } from "../../api/pokeapi.js";

export function AppBar({
  showBack = false,
  onBack,
  onNavigateHome,
  onNavigateFavorites,
  onSearchSuccess,
  onSearchError,
  searchDisabled = false,
}) {
  const { isDark, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);

  const handleSearchSubmit = async (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setSearching(true);
    onSearchError?.(null);

    try {
      const pokemon = await fetchPokemon(trimmed);
      onSearchSuccess?.(pokemon.id);
      setQuery("");
    } catch (err) {
      if (err instanceof NotFoundError) {
        onSearchError?.("Pokémon no encontrado. Prueba otro nombre o ID.");
      } else if (err instanceof NetworkError) {
        onSearchError?.(err.message);
      } else {
        onSearchError?.("Error al buscar el Pokémon.");
      }
    } finally {
      setSearching(false);
    }
  };

  return (
    <header className="app-bar">
      <div className="app-bar__nav-left">
        {showBack ? (
          <button
            type="button"
            className="icon-btn icon-btn--on-surface"
            onClick={onBack}
            aria-label="Volver"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        ) : null}
        <button
          type="button"
          className="app-bar__brand-btn app-bar__brand"
          onClick={onNavigateHome}
        >
          Pokedex Lab
        </button>
      </div>

      {!searchDisabled ? (
        <form className="app-bar__search" onSubmit={handleSearchSubmit}>
          <span className="material-symbols-outlined app-bar__search-icon">
            search
          </span>
          <input
            className="app-bar__search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre o ID (ej. 001 o Bulbasaur)"
            aria-label="Buscar Pokémon"
            disabled={searching}
          />
        </form>
      ) : null}

      <div className="app-bar__nav-right">
        <button
          type="button"
          className="icon-btn icon-btn--primary"
          onClick={toggleTheme}
          aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
        >
          <span className="material-symbols-outlined">
            {isDark ? "dark_mode" : "light_mode"}
          </span>
        </button>
        <button
          type="button"
          className={`icon-btn icon-btn--primary${favorites.length > 0 ? " app-bar__fav--active" : ""}`}
          onClick={onNavigateFavorites}
          aria-label="Ver favoritos"
        >
          <span
            className={
              favorites.length > 0
                ? "material-symbols-outlined material-symbols-outlined--filled"
                : "material-symbols-outlined"
            }
          >
            favorite
          </span>
        </button>
      </div>
    </header>
  );
}
