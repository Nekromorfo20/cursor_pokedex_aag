import { STAT_ORDER } from "../../utils/constants.js";
import { StatBar } from "../shared/StatBar.jsx";

export function StatsPanel({ pokemon, totalStats }) {
  const maxStat = Math.max(
    ...pokemon.stats.map((s) => s.base_stat),
    1
  );

  return (
    <section className="stats-panel">
      <header className="stats-panel__header">
        <h3 className="stats-panel__title">
          <span className="material-symbols-outlined">query_stats</span>
          ESTADÍSTICAS BASE
        </h3>
        <span className="stats-panel__total">TOTAL: {totalStats}</span>
      </header>
      <div className="stats-panel__list">
        {STAT_ORDER.map((statName) => {
          const stat = pokemon.stats.find((s) => s.stat.name === statName);
          if (!stat) return null;
          return (
            <StatBar
              key={statName}
              statName={statName}
              value={stat.base_stat}
              highlight={stat.base_stat === maxStat}
            />
          );
        })}
      </div>
    </section>
  );
}
