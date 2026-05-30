import { capitalizeName } from "../../utils/constants.js";

export function AbilitiesSection({ abilities }) {
  if (!abilities.length) return null;

  return (
    <div className="abilities-grid">
      {abilities.map((ability) => (
        <section key={ability.name} className="ability-card">
          <h4
            className={
              ability.isHidden
                ? "ability-card__label ability-card__label--secondary"
                : "ability-card__label"
            }
          >
            {ability.label}
          </h4>
          <h5 className="ability-card__title">
            {capitalizeName(ability.name.replace("-", " "))}
          </h5>
          <p className="ability-card__description">{ability.description}</p>
        </section>
      ))}
    </div>
  );
}
