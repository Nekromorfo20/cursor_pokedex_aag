export function FooterBar({ showResearchLine = false }) {
  return (
    <footer className="footer-bar">
      <div className="footer-bar__info">
        <span className="footer-bar__copyright">
          © 2024 Pokedex Lab. Datos vía PokeAPI.
        </span>
        {showResearchLine ? (
          <span className="footer-bar__subtitle">
            Depto. de Investigación. Nivel de Acceso 5
          </span>
        ) : null}
      </div>
      <div className="footer-bar__links">
        <span className="footer-bar__link">Documentación</span>
        <span className="footer-bar__link">Estado de la API</span>
        <span className="footer-bar__link">Privacidad</span>
      </div>
    </footer>
  );
}
