import { useState } from "react";
import { GENERATIONS } from "../utils/constants.js";
import { usePokemonList } from "../hooks/usePokemonList.js";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll.js";
import { SideNav } from "../components/layout/SideNav.jsx";
import { FooterBar } from "../components/layout/FooterBar.jsx";
import { PokemonCard } from "../components/explorer/PokemonCard.jsx";
import { Spinner } from "../components/shared/Spinner.jsx";
import { ErrorMessage } from "../components/shared/ErrorMessage.jsx";
import { AdvancedFiltersModal } from "../components/shared/AdvancedFiltersModal.jsx";

export function ExplorerPage({
  typeFilter,
  generationFilter,
  onTypeFilter,
  onGenerationFilter,
  onClearFilters,
  onSelectPokemon,
  searchError,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const { pokemon, totalCount, isLoading, error, hasMore, loadMore } =
    usePokemonList({ typeFilter, generationFilter });

  const sentinelRef = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    isLoading,
  });

  const genLabel = generationFilter
    ? GENERATIONS.find((g) => g.id === generationFilter)?.region
    : "todas las regiones";

  const displayCount = totalCount > 0 ? totalCount : pokemon.length;

  return (
    <>
      <div className="explorer-page__body">
        <SideNav
          typeFilter={typeFilter}
          onTypeFilter={onTypeFilter}
          onOpenAdvancedFilters={() => setModalOpen(true)}
          activeView="explorer"
        />
        <main className="explorer-page__main">
          <div className="explorer-page__container">
            <header className="page-header">
              <div>
                <h1 className="page-header__title">Explorador</h1>
                <p className="page-header__subtitle">
                  {generationFilter
                    ? `Escaneando base de datos de la región ${genLabel}...`
                    : typeFilter
                      ? `Filtrando por tipo ${typeFilter}...`
                      : "Escaneando base de datos Pokémon..."}
                </p>
              </div>
              <div className="page-header__status">
                <span className="material-symbols-outlined page-header__status-icon">
                  radar
                </span>
                <span>
                  ACTUALIZACIÓN EN VIVO: {displayCount} ENTRADAS ENCONTRADAS
                </span>
              </div>
            </header>

            <ErrorMessage message={searchError} inline />
            <ErrorMessage message={error} />

            {isLoading && pokemon.length === 0 ? (
              <Spinner label="SINCRONIZANDO CON EL SERVIDOR..." />
            ) : null}

            {!isLoading && pokemon.length === 0 && !error ? (
              <p className="empty-state">No hay Pokémon que mostrar.</p>
            ) : null}

            <div className="pokemon-grid">
              {pokemon.map((p) => (
                <PokemonCard
                  key={p.id}
                  pokemon={p}
                  onSelect={onSelectPokemon}
                />
              ))}
            </div>

            {pokemon.length > 0 && hasMore ? (
              <div ref={sentinelRef}>
                {isLoading ? (
                  <Spinner label="SINCRONIZANDO CON EL SERVIDOR..." />
                ) : null}
              </div>
            ) : null}

            {pokemon.length > 0 && !hasMore && !isLoading ? (
              <p className="empty-state" style={{ marginTop: "2.4rem" }}>
                Fin del listado.
              </p>
            ) : null}
          </div>
        </main>
      </div>
      <FooterBar />
      <AdvancedFiltersModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        generationFilter={generationFilter}
        onSelectGeneration={onGenerationFilter}
        onClearFilters={() => {
          onClearFilters();
          setModalOpen(false);
        }}
      />
    </>
  );
}
