import { useFavorites } from "../../context/FavoritesContext.jsx";
import { getOfficialArtworkUrl } from "../../utils/constants.js";
import { Reticle } from "../shared/Reticle.jsx";

export function ScannerCard({ pokemon }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(pokemon.id);

  const handleFavClick = () => {
    toggleFavorite(pokemon.id);
  };

  return (
    <div className="scanner-card">
      <div className="scanner-card__glow" aria-hidden="true" />
      <div className="scanner-card__frame">
        <Reticle variant="hero" />
        <img
          className="scanner-card__artwork"
          src={getOfficialArtworkUrl(pokemon.id)}
          alt={pokemon.name}
        />
      </div>
      <button
        type="button"
        className={
          favorited
            ? "scanner-card__fab scanner-card__fab--favorited"
            : "scanner-card__fab"
        }
        onClick={handleFavClick}
        aria-label={
          favorited ? "Quitar de favoritos" : "Guardar en la Pokéball"
        }
      >
        <span
          className={
            favorited
              ? "material-symbols-outlined scanner-card__fab-icon material-symbols-outlined--filled"
              : "material-symbols-outlined scanner-card__fab-icon"
          }
        >
          capture
        </span>
      </button>
    </div>
  );
}
