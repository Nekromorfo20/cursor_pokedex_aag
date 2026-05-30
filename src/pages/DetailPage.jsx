import { usePokemonDetail } from "../hooks/usePokemonDetail.js";
import { SideNav } from "../components/layout/SideNav.jsx";
import { FooterBar } from "../components/layout/FooterBar.jsx";
import { BottomNav } from "../components/layout/BottomNav.jsx";
import { ScannerCard } from "../components/detail/ScannerCard.jsx";
import { IdentityBanner } from "../components/detail/IdentityBanner.jsx";
import { StatsPanel } from "../components/detail/StatsPanel.jsx";
import { AbilitiesSection } from "../components/detail/AbilitiesSection.jsx";
import { EvolutionChain } from "../components/detail/EvolutionChain.jsx";
import { Spinner } from "../components/shared/Spinner.jsx";
import { ErrorMessage } from "../components/shared/ErrorMessage.jsx";

export function DetailPage({
  pokemonId,
  onSelectPokemon,
  onNavigateHome,
  onTypeFilter,
  onOpenAdvancedFilters,
}) {
  const {
    pokemon,
    description,
    abilities,
    evolutionNodes,
    totalStats,
    isLoading,
    error,
  } = usePokemonDetail(pokemonId);

  return (
    <>
      <div className="detail-page__body">
        <SideNav
          onTypeFilter={onTypeFilter}
          onOpenAdvancedFilters={onOpenAdvancedFilters}
        />
        <main className="detail-page__main">
          {isLoading ? <Spinner label="ESCANEANDO ESPECIMEN..." /> : null}
          <ErrorMessage message={error} />

          {pokemon && !error ? (
            <div className="hero-grid">
              <div className="hero-grid__col hero-grid__col--left">
                <ScannerCard pokemon={pokemon} />
                <IdentityBanner
                  pokemon={pokemon}
                  description={description}
                />
              </div>
              <div className="hero-grid__col hero-grid__col--right">
                <StatsPanel pokemon={pokemon} totalStats={totalStats} />
                <AbilitiesSection abilities={abilities} />
                <EvolutionChain
                  nodes={evolutionNodes}
                  currentPokemonId={pokemon.id}
                  onSelectPokemon={onSelectPokemon}
                />
              </div>
            </div>
          ) : null}

          <FooterBar showResearchLine />
        </main>
      </div>
      <BottomNav onNavigateHome={onNavigateHome} />
    </>
  );
}
