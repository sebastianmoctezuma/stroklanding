import Image from "next/image";

/**
 * Hero atmosphere: a desert of dunes at dusk (rendered 3D, like a product
 * landscape), graphite (the site is dark-only). It sits low so the
 * copy reads on the dark sky, then fades into the page. A fine grain keeps the
 * render from looking flat. Static image: no WebGL at runtime.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-mesh-dark absolute inset-0">
        <span className="mesh-orb mesh-orb-a" />
        <span className="mesh-orb mesh-orb-b" />
        <span className="mesh-orb mesh-orb-c" />
      </div>
      <div className="hero-dunes absolute inset-x-0 top-[18%] h-[min(92svh,64rem)] sm:top-[12%]">
        <Image src="/hero/dunes-dark-v2.webp" alt="" fill priority quality={90} sizes="100vw" className="dunes-dark object-cover object-[50%_40%]" />
      </div>
      <div className="hero-scrim absolute inset-0" />
      <div className="hero-grain absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-b from-transparent to-surface" />
    </div>
  );
}
