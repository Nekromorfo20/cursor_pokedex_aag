import { Fragment } from "react";
import { capitalizeName, getOfficialArtworkUrl } from "../../utils/constants.js";

export function EvolutionChain({ nodes, currentPokemonId, onSelectPokemon }) {
  if (!nodes.length) return null;

  return (
    <section className="evolution-panel">
      <h3 className="evolution-panel__title">
        <span className="material-symbols-outlined">conversion_path</span>
        DATOS DE EVOLUCIÓN
      </h3>
      <div className="evolution-chain">
        {nodes.map((node, index) => (
          <Fragment key={node.speciesName}>
            {index > 0 ? (
              <>
                <span className="material-symbols-outlined evolution-chain__arrow evolution-chain__arrow--desktop">
                  double_arrow
                </span>
                <span className="material-symbols-outlined evolution-chain__arrow evolution-chain__arrow--mobile">
                  double_arrow
                </span>
              </>
            ) : null}
            <button
              type="button"
              className={
                node.id === currentPokemonId
                  ? "evo-node evo-node--current"
                  : "evo-node"
              }
              onClick={() => node.id && onSelectPokemon(node.id)}
              disabled={!node.id}
              aria-label={`Ver ${capitalizeName(node.speciesName)}`}
            >
              <div className="evo-node__circle">
                {node.id ? (
                  <img
                    className="evo-node__image"
                    src={getOfficialArtworkUrl(node.id)}
                    alt={node.speciesName}
                  />
                ) : null}
              </div>
              <p className="evo-node__name">
                {capitalizeName(node.speciesName)}
              </p>
            </button>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
