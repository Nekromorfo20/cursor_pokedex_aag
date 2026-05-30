import { GENERATIONS } from "../../utils/constants.js";

export function AdvancedFiltersModal({
  isOpen,
  onClose,
  generationFilter,
  onSelectGeneration,
  onClearFilters,
}) {
  if (!isOpen) return null;

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="filters-modal-title"
      onClick={handleOverlayClick}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <div className="modal-panel">
        <h2 id="filters-modal-title" className="modal-panel__title">
          Filtros avanzados
        </h2>
        <p className="page-header__subtitle" style={{ marginBottom: "1.6rem" }}>
          Filtrar por generación
        </p>
        <div className="generation-list">
          {GENERATIONS.map((gen) => (
            <button
              key={gen.id}
              type="button"
              className={
                generationFilter === gen.id
                  ? "generation-list__item generation-list__item--active"
                  : "generation-list__item"
              }
              onClick={() => {
                onSelectGeneration(gen.id);
                onClose();
              }}
            >
              {gen.name} — {gen.region}
            </button>
          ))}
        </div>
        <div className="modal-panel__actions">
          <button type="button" className="btn" onClick={onClearFilters}>
            Limpiar filtros
          </button>
          <button type="button" className="btn btn--surface" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
