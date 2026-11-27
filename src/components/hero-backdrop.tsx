/**
 * Hero atmosphere: a slow mesh of lime and deep-green light pooled behind the
 * symbol, over a fine grain. Low contrast by design: it gives the hero depth
 * and brand colour without becoming a gradient you notice.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-spot absolute inset-0" />
      <div className="hero-mesh absolute inset-0">
        <span className="mesh-orb mesh-orb-a" />
        <span className="mesh-orb mesh-orb-b" />
        <span className="mesh-orb mesh-orb-c" />
      </div>
      <div className="hero-vignette absolute inset-0" />
      <div className="hero-grain absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-surface" />
    </div>
  );
}
