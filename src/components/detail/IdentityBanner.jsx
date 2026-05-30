import {
  capitalizeName,
  formatPokemonId,
} from "../../utils/constants.js";
import { TypeBadge } from "../shared/TypeBadge.jsx";

export function IdentityBanner({ pokemon, description }) {
  return (
    <section className="glass-panel identity-banner">
      <header className="identity-banner__header">
        <div className="identity-banner__title-group">
          <span className="identity-banner__pokedex-id">
            {formatPokemonId(pokemon.id)}
          </span>
          <h2 className="identity-banner__name">
            {capitalizeName(pokemon.name)}
          </h2>
        </div>
        <div className="identity-banner__types">
          {pokemon.types.map(({ type }) => (
            <TypeBadge key={type.name} type={type.name} large />
          ))}
        </div>
      </header>
      {description ? (
        <p className="identity-banner__description">{description}</p>
      ) : null}
    </section>
  );
}
