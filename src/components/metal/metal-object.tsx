"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MetalKind } from "./scene";

type Props = {
  kind: MetalKind;
  /** PNG renderizado del mismo objeto: se ve mientras carga WebGL y si no hay WebGL. */
  poster: string;
  sizes: string;
  className?: string;
  /** Desfase del ciclo para que dos objetos juntos no se muevan al mismo tiempo. */
  phase?: number;
};

// Después del primer objeto pintado, los remontajes (cambio de idioma) cambian el PNG por el
// canvas sin fundido: el motor ya está caliente y el cuadro llega en el siguiente frame.
let warm = false;

/**
 * Objeto de plata líquida en tiempo real. El motor WebGL (compartido por todos) se carga
 * solo cuando el objeto se acerca a la vista; mientras tanto se ve el PNG.
 */
export function MetalObject({ kind, poster, sizes, className = "", phase = 0 }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [instant] = useState(() => warm);

  useEffect(() => {
    const el = box.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    // En teléfonos y tabletas se queda la imagen: tres canvas WebGL pintando mientras se hace
    // scroll le quitan fluidez a la página, y así tampoco se descarga three.js.
    if (window.matchMedia("(pointer: coarse), (max-width: 767px)").matches) return;
    let alive = true;
    let api: typeof import("./engine") | null = null;
    const inst = {
      kind,
      canvas,
      phase,
      visible: false,
      onFirstFrame: () => {
        warm = true;
        if (alive) setReady(true);
      },
    };

    let loading = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        inst.visible = entry.isIntersecting;
        if (!inst.visible) return;
        if (api) return api.kick();
        if (loading) return;
        loading = true;
        import("./engine").then((m) => {
          if (!alive) return;
          api = m;
          m.register(inst);
        });
      },
      { rootMargin: "200px" },
    );
    io.observe(el);

    return () => {
      alive = false;
      io.disconnect();
      api?.unregister(inst);
    };
  }, [kind, phase]);

  return (
    <div ref={box} data-ready={ready} data-instant={instant || undefined} className={`metal-object relative ${className}`}>
      <Image src={poster} alt="" fill sizes={sizes} className="metal-poster object-contain" />
      <canvas ref={canvasRef} aria-hidden="true" className="metal-canvas" />
    </div>
  );
}
