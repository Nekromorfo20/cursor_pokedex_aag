export function BottomNav({ onNavigateHome }) {
  return (
    <nav className="bottom-nav">
      <button
        type="button"
        className="bottom-nav__item bottom-nav__item--active"
        onClick={onNavigateHome}
      >
        <span className="material-symbols-outlined material-symbols-outlined--filled">
          capture
        </span>
        <span className="bottom-nav__label">DEX</span>
      </button>
      <button type="button" className="bottom-nav__item">
        <span className="material-symbols-outlined">history_edu</span>
        <span className="bottom-nav__label">GENS</span>
      </button>
      <button type="button" className="bottom-nav__item">
        <span className="material-symbols-outlined">bolt</span>
        <span className="bottom-nav__label">MOVS</span>
      </button>
      <button type="button" className="bottom-nav__item">
        <span className="material-symbols-outlined">settings</span>
        <span className="bottom-nav__label">AJUSTES</span>
      </button>
    </nav>
  );
}
