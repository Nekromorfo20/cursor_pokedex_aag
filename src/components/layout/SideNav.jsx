import { POKEMON_TYPES, TYPE_LABELS } from "../../utils/constants.js";

export function SideNav({
  typeFilter = null,
  onTypeFilter = () => {},
  onOpenAdvancedFilters = () => {},
  activeView = "explorer",
}) {
  return (
    <aside className="side-nav">
      <div className="side-nav__header">
        <h2 className="side-nav__title">DEX-Scanner</h2>
        <p className="side-nav__subtitle">V2.4 Transmisión en Vivo</p>
      </div>

      <nav className="side-nav__menu">
        <button
          type="button"
          className={
            activeView === "explorer"
              ? "side-nav__link side-nav__link--active side-nav__link--button"
              : "side-nav__link side-nav__link--button"
          }
        >
          <span className="material-symbols-outlined">capture</span>
          <span className="side-nav__link-text">Todos los Pokémon</span>
        </button>
      </nav>

      <div className="filter-list">
        <p className="filter-list__title">Filtrar por Tipo</p>
        <div className="filter-list__grid filter-list__grid--scroll">
          {POKEMON_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={
                typeFilter === type
                  ? "filter-chip filter-chip--active"
                  : "filter-chip"
              }
              onClick={() => onTypeFilter(typeFilter === type ? null : type)}
            >
              {TYPE_LABELS[type].toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="btn btn--surface btn--block side-nav__footer-action"
        onClick={onOpenAdvancedFilters}
      >
        Filtros Avanzados
      </button>
    </aside>
  );
}
