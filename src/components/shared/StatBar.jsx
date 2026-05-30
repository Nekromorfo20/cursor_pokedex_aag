import { useEffect, useState } from "react";
import { STAT_LABELS } from "../../utils/constants.js";

const MAX_STAT = 255;

export function StatBar({ statName, value, highlight = false, compact = false }) {
  const [width, setWidth] = useState(0);
  const label = STAT_LABELS[statName] ?? statName.toUpperCase();
  const percent = Math.min(100, (value / MAX_STAT) * 100);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setWidth(percent);
    });
    return () => cancelAnimationFrame(id);
  }, [percent]);

  if (compact) {
    return (
      <div className="pokemon-card__stat">
        <div className="pokemon-card__stat-head">
          <span>{label}</span>
          <span>
            {value}/{MAX_STAT}
          </span>
        </div>
        <div className="pokemon-card__stat-track">
          <div
            className="pokemon-card__stat-fill"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  }

  const fillClass = highlight
    ? "stat-row__fill stat-row__fill--primary"
    : "stat-row__fill";

  return (
    <div className="stat-row">
      <div className="stat-row__head">
        <span>{label}</span>
        <span className="stat-row__value">{value}</span>
      </div>
      <div className="stat-row__track">
        <div className={fillClass} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
