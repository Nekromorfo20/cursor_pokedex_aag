export function Reticle({ variant = "compact" }) {
  const modifier = variant === "hero" ? "reticle--hero" : "reticle--compact";
  return (
    <div className={`reticle ${modifier}`} aria-hidden="true">
      <span className="reticle__corner reticle__corner--top-left" />
      <span className="reticle__corner reticle__corner--top-right" />
      <span className="reticle__corner reticle__corner--bottom-left" />
      <span className="reticle__corner reticle__corner--bottom-right" />
    </div>
  );
}
