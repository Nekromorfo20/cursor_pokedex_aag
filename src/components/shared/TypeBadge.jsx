import { TYPE_LABELS } from "../../utils/constants.js";

export function TypeBadge({ type, large = false }) {
  const name = type?.toLowerCase() ?? "normal";
  const label = TYPE_LABELS[name] ?? name;
  const sizeClass = large ? " type-badge--lg" : "";

  return (
    <span className={`type-badge type-badge--${name}${sizeClass}`}>
      {label}
    </span>
  );
}
