import { useCallback, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import { useRouter } from "./hooks/useRouter.js";
import { AppBar } from "./components/layout/AppBar.jsx";
import { ExplorerPage } from "./pages/ExplorerPage.jsx";
import { DetailPage } from "./pages/DetailPage.jsx";
import { FavoritesPage } from "./pages/FavoritesPage.jsx";
import { AdvancedFiltersModal } from "./components/shared/AdvancedFiltersModal.jsx";

function AppContent() {
  const { route, navigate, goBack } = useRouter();
  const [typeFilter, setTypeFilter] = useState(null);
  const [generationFilter, setGenerationFilter] = useState(null);
  const [searchError, setSearchError] = useState(null);
  const [detailFiltersOpen, setDetailFiltersOpen] = useState(false);

  const navigateHome = useCallback(() => {
    setSearchError(null);
    navigate("/");
  }, [navigate]);

  const navigateFavorites = useCallback(() => {
    setSearchError(null);
    navigate("/favoritos");
  }, [navigate]);

  const navigateToPokemon = useCallback(
    (id) => {
      setSearchError(null);
      navigate(`/pokemon/${id}`);
    },
    [navigate]
  );

  const handleClearFilters = useCallback(() => {
    setTypeFilter(null);
    setGenerationFilter(null);
  }, []);

  const handleTypeFilter = useCallback((type) => {
    setTypeFilter(type);
    setGenerationFilter(null);
    if (route.page !== "explorer") {
      navigate("/");
    }
  }, [route.page, navigate]);

  const handleGenerationFilter = useCallback((genId) => {
    setGenerationFilter(genId);
    setTypeFilter(null);
    if (route.page !== "explorer") {
      navigate("/");
    }
  }, [route.page, navigate]);

  const shellClass =
    route.page === "detail"
      ? "app-shell detail-page"
      : "app-shell app-shell--explorer explorer-page";

  return (
    <div className={shellClass}>
      <AppBar
        showBack={route.page === "detail"}
        onBack={goBack}
        onNavigateHome={navigateHome}
        onNavigateFavorites={navigateFavorites}
        onSearchSuccess={navigateToPokemon}
        onSearchError={setSearchError}
        searchDisabled={route.page === "detail"}
      />

      {route.page === "explorer" ? (
        <ExplorerPage
          typeFilter={typeFilter}
          generationFilter={generationFilter}
          onTypeFilter={handleTypeFilter}
          onGenerationFilter={handleGenerationFilter}
          onClearFilters={handleClearFilters}
          onSelectPokemon={navigateToPokemon}
          searchError={searchError}
        />
      ) : null}

      {route.page === "detail" ? (
        <DetailPage
          pokemonId={route.pokemonId}
          onSelectPokemon={navigateToPokemon}
          onNavigateHome={navigateHome}
          onTypeFilter={handleTypeFilter}
          onOpenAdvancedFilters={() => setDetailFiltersOpen(true)}
        />
      ) : null}

      {route.page === "favorites" ? (
        <FavoritesPage
          onSelectPokemon={navigateToPokemon}
          onTypeFilter={handleTypeFilter}
          onOpenAdvancedFilters={() => setDetailFiltersOpen(true)}
        />
      ) : null}

      {route.page === "detail" || route.page === "favorites" ? (
        <AdvancedFiltersModal
          isOpen={detailFiltersOpen}
          onClose={() => setDetailFiltersOpen(false)}
          generationFilter={generationFilter}
          onSelectGeneration={handleGenerationFilter}
          onClearFilters={() => {
            handleClearFilters();
            setDetailFiltersOpen(false);
            navigate("/");
          }}
        />
      ) : null}

      {route.page === "explorer" ? (
        <button
          type="button"
          className="fab"
          aria-label="Volver al inicio"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="material-symbols-outlined">arrow_upward</span>
        </button>
      ) : null}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <AppContent />
      </FavoritesProvider>
    </ThemeProvider>
  );
}
