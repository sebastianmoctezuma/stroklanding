import type { CSSProperties } from "react";
import { SYMBOL_PIECES, SYMBOL_VIEWBOX } from "./logo";

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/**
 * The STROK symbol assembling itself: outlines trace first, then each block
 * steps into place. Visible by default; CSS-only, and it fades instead of
 * moving under reduced motion.
 */
export function AssemblyFigure({ label, className = "mx-auto w-full max-w-[15rem] sm:max-w-[19rem] lg:max-w-[22rem]" }: { label: string; className?: string }) {
  return (
    <div className={className}>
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
        <g fill="var(--fg)">
          {SYMBOL_PIECES.map((points, i) => (
            <polygon key={points} points={points} className="assemble-piece" style={vars({ "--i": i })} />
          ))}
        </g>
      </svg>
    </div>
  );
}
