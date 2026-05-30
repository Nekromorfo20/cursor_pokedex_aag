import { useFavorites } from "../../context/FavoritesContext.jsx";
import {
  capitalizeName,
  formatPokemonId,
  getOfficialArtworkUrl,
} from "../../utils/constants.js";
import { getHpFromPokemon } from "../../api/pokeapi.js";
import { TypeBadge } from "../shared/TypeBadge.jsx";
import { StatBar } from "../shared/StatBar.jsx";
import { Reticle } from "../shared/Reticle.jsx";

export function PokemonCard({ pokemon, onSelect }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const primaryType = pokemon.types[0]?.type?.name ?? "normal";
  const favorited = isFavorite(pokemon.id);
  const hp = getHpFromPokemon(pokemon);

  const handleCardClick = () => onSelect(pokemon.id);

  const handleFavClick = (event) => {
    event.stopPropagation();
    toggleFavorite(pokemon.id);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardClick();
    }
  };

  return (
    <article
      className="pokemon-card pokemon-card--clickable"
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Ver detalle de ${capitalizeName(pokemon.name)}`}
    >
      <div className="pokemon-card__media">
        <Reticle variant="compact" />
        <img
          className={`pokemon-card__artwork pokemon-card__artwork--${primaryType}`}
          src={getOfficialArtworkUrl(pokemon.id)}
          alt={capitalizeName(pokemon.name)}
          loading="lazy"
        />
        <span className="pokemon-card__id">{formatPokemonId(pokemon.id)}</span>
        <button
          type="button"
          className="pokemon-card__fav"
          onClick={handleFavClick}
          aria-label={
            favorited ? "Quitar de favoritos" : "Guardar en la Pokéball"
          }
        >
          <span
            className={
              favorited
                ? "material-symbols-outlined material-symbols-outlined--filled"
                : "material-symbols-outlined"
            }
          >
            capture
          </span>
        </button>
      </div>
      <div className="pokemon-card__body">
        <h3 className="pokemon-card__name">{capitalizeName(pokemon.name)}</h3>
        <div className="pokemon-card__types">
          {pokemon.types.map(({ type }) => (
            <TypeBadge key={type.name} type={type.name} />
          ))}
        </div>
        <StatBar statName="hp" value={hp} compact />
      </div>
    </article>
  );
}
