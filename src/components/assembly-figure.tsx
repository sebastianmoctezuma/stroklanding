import type { CSSProperties } from "react";
import { SYMBOL_PIECES, SYMBOL_VIEWBOX } from "./logo";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Centro de cada cara del símbolo (mismo orden que SYMBOL_PIECES). */
const NODES: [number, number][] = [
  [28.5, 214.3],
  [126, 200],
  [105.6, 141.3],
  [28.5, 114.8],
  [154.6, 84],
  [93, 48.5],
];
/** Nodos de afuera: la "red" a la que se conecta el símbolo. */
const SATELLITES: [number, number][] = [
  [-34, 36],
  [222, 22],
  [228, 156],
  [-38, 168],
  [212, 262],
  [-26, 262],
];
/** Conexiones internas (entre caras) y externas (cara → satélite). */
const LINKS: [number, number][] = [
  [5, 4], [5, 3], [3, 2], [2, 4], [2, 1], [1, 0], [0, 3], [4, 1],
];
const OUT: [number, number][] = [
  [0, 5], [1, 4], [2, 1], [3, 3], [4, 1], [5, 0],
];

const line = ([x1, y1]: [number, number], [x2, y2]: [number, number]) => `M${x1} ${y1} L${x2} ${y2}`;

/**
 * The Strok symbol assembling itself: outlines trace first, then each block
 * steps into place. Once built, it "thinks": a neural network lights up over
 * it (signals travel between the faces and out to the nodes around, and each
 * face activates in turn). CSS-only; under reduced motion it just fades in.
 */
export function AssemblyFigure({ label }: { label: string }) {
  const paths = [
    ...LINKS.map(([a, b]) => line(NODES[a], NODES[b])),
    ...OUT.map(([s, n]) => line(SATELLITES[s], NODES[n])),
  ];
  return (
    <div className="mx-auto w-full max-w-[15rem] sm:max-w-[19rem] lg:max-w-[22rem]">
      <svg viewBox={SYMBOL_VIEWBOX} className="w-full overflow-visible" role="img" aria-label={label}>
        <g fill="none" stroke="var(--line-strong)" strokeWidth="0.75" strokeLinejoin="round">
          {SYMBOL_PIECES.map((points, i) => (
            <polygon
              key={`ghost-${points}`}
              points={points}
              pathLength={1}
              className="assemble-ghost"
              style={vars({ "--i": i })}
            />
          ))}
        </g>

        {/* red neuronal: cables tenues que se dibujan detrás */}
        <g fill="none" stroke="var(--line-strong)" strokeWidth="0.8" strokeLinecap="round">
          {paths.map((d, i) => (
            <path key={`wire-${d}`} d={d} pathLength={1} className="ai-wire" style={vars({ "--i": i })} />
          ))}
        </g>
        <g fill="var(--dot)">
          {SATELLITES.map(([x, y], i) => (
            <circle key={`sat-${x}-${y}`} cx={x} cy={y} r={3.2} className="ai-sat" style={vars({ "--i": i })} />
          ))}
        </g>

        <g fill="var(--fg)">
          {SYMBOL_PIECES.map((points, i) => (
            <polygon key={points} points={points} className="assemble-piece" style={vars({ "--i": i })} />
          ))}
        </g>

        {/* cada cara se "activa" por turnos, como una neurona */}
        <g fill="var(--dot)">
          {SYMBOL_PIECES.map((points, i) => (
            <polygon key={`act-${points}`} points={points} className="ai-activate" style={vars({ "--i": i })} />
          ))}
        </g>

        {/* señales que viajan por la red */}
        <g fill="none" stroke="var(--dot)" strokeWidth="2" strokeLinecap="round">
          {paths.map((d, i) => (
            <path key={`pulse-${d}`} d={d} pathLength={1} className="ai-pulse" style={vars({ "--i": i, "--d": `${1.6 + (i % 5) * 0.35}s` })} />
          ))}
        </g>
        <g fill="var(--dot)">
          {NODES.map(([x, y], i) => (
            <circle key={`node-${x}-${y}`} cx={x} cy={y} r={3.6} className="ai-node" style={vars({ "--i": i })} />
          ))}
        </g>
      </svg>
    </div>
  );
}
