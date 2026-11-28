import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*
 * Objetos de plata satinada (como los de Plata Card) en tiempo real.
 * Metal cepillado, no espejo: estudio muy claro con degradados amplios, cantos que brillan finos
 * y un cepillado sutil (lineal en placas, circular en monedas). Sin acentos de color: plata neutra (el lima vive en la interfaz, no en el metal).
 */

export type MetalKind = "software" | "web" | "ai" | "chat" | "coin";

/** Una pieza que se separa del conjunto y regresa (como las rebanadas de la esfera de Plata). */
export type Part = { obj: THREE.Object3D; base: THREE.Vector3; dir: THREE.Vector3; spin: number };
export type Built = { root: THREE.Group; parts: Part[]; tick?: (t: number) => void };

/**
 * Estudio de luz. En claro: clave alta (blanco y gris perla), como Plata. En oscuro: grafito, para
 * que la plata no deslumbre sobre el fondo negro; se conservan los cantos brillantes y el lima.
 */
export function makeEnvironment(renderer: THREE.WebGLRenderer, dark = false) {
  const scene = new THREE.Scene();

  // Estudio de clave alta: casi todo blanco y gris perla, con un costado gris medio que da volumen.
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  const v = g.createLinearGradient(0, 0, 0, 256);
  const sky = dark ? ["#d4d7db", "#8b9098", "#50545b", "#24272b"] : ["#ffffff", "#e7e9ec", "#b3b7bd", "#80858c"];
  v.addColorStop(0, sky[0]);
  v.addColorStop(0.4, sky[1]);
  v.addColorStop(0.58, sky[2]);
  v.addColorStop(1, sky[3]);
  g.fillStyle = v;
  g.fillRect(0, 0, 512, 256);
  // costado gris (alrededor del objeto): degradado horizontal suave
  const h = g.createLinearGradient(0, 0, 512, 0);
  const side = dark ? "28,30,34" : "98,103,110";
  h.addColorStop(0, `rgba(${side},0.2)`);
  h.addColorStop(0.16, `rgba(${side},0.85)`);
  h.addColorStop(0.36, `rgba(${side},0)`);
  h.addColorStop(0.58, `rgba(${side},0)`);
  h.addColorStop(0.8, `rgba(${side},0.75)`);
  h.addColorStop(1, `rgba(${side},0.2)`);
  g.fillStyle = h;
  g.fillRect(0, 0, 512, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  scene.background = tex;

  // Los paneles de luz llevan los bordes difuminados: un borde duro y muy brillante se refleja en
  // escalones (pixeleado) sobre un metal casi espejo.
  const fc0 = document.createElement("canvas");
  fc0.width = fc0.height = 128;
  const f0 = fc0.getContext("2d")!;
  const rg = f0.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, "rgba(255,255,255,1)");
  rg.addColorStop(0.45, "rgba(255,255,255,0.85)");
  rg.addColorStop(1, "rgba(255,255,255,0)");
  f0.fillStyle = rg;
  f0.fillRect(0, 0, 128, 128);
  const feather = new THREE.CanvasTexture(fc0);
  const panel = (hex: number, k: number, pos: [number, number, number], w: number, h: number) => {
    const kk = dark && hex === 0xffffff ? k * 0.75 : k;
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 1.5, h * 1.5),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(hex).multiplyScalar(kk),
        map: feather,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  // Plano frontal con degradado diagonal (blanco arriba-izquierda → gris abajo-derecha): es lo que
  // reflejan las caras, así cada cara barre del blanco al gris como en los objetos de Plata.
  {
    const fc = document.createElement("canvas");
    fc.width = fc.height = 256;
    const fg = fc.getContext("2d")!;
    const d = fg.createLinearGradient(0, 0, 256, 256);
    const fr = dark ? ["#eceef1", "#a3a8b0", "#4a4e55", "#1f2125"] : ["#ffffff", "#f1f2f4", "#b4b8be", "#6f747b"];
    d.addColorStop(0, fr[0]);
    d.addColorStop(0.35, fr[1]);
    d.addColorStop(0.62, fr[2]);
    d.addColorStop(1, fr[3]);
    fg.fillStyle = d;
    fg.fillRect(0, 0, 256, 256);
    const ft = new THREE.CanvasTexture(fc);
    ft.colorSpace = THREE.SRGBColorSpace;
    const front = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 26),
      new THREE.MeshBasicMaterial({ map: ft, side: THREE.DoubleSide, toneMapped: false }),
    );
    front.position.set(0, 0, 9);
    front.lookAt(0, 0, 0);
    scene.add(front);
  }
  // luces de canto: tiras delgadas y brillantes que encienden los bordes
  panel(0xffffff, 3.2, [-9, 6, -4], 1.6, 12);
  panel(0xffffff, 3.2, [0, 9, 4], 14, 3); // cenital grande
  // tira de brillo vertical al frente: al girar el estudio, barre la superficie como un reflejo
  panel(0xffffff, 4, [3.5, 1, 10], 1.8, 18);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(scene, 0.05, 0.1, 100, { size: 512 }).texture;
  pmrem.dispose();
  scene.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  tex.dispose();
  feather.dispose();
  return env;
}

// Cepillado: vetas finas en un canvas que se usan como mapa de rugosidad y de relieve.
// Las caras de las extrusiones tienen UV = (x, y), así que el patrón cae parejo en el plano.
let brush: "linear" | "radial" = "linear";
const brushTex: Partial<Record<"linear" | "radial", THREE.Texture>> = {};
function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}
function brushTexture(kind: "linear" | "radial") {
  const cached = brushTex[kind];
  if (cached) return cached;
  const N = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const g = c.getContext("2d")!;
  g.fillStyle = "rgb(200,200,200)";
  g.fillRect(0, 0, N, N);
  const r = rand(kind === "linear" ? 7 : 11);
  for (let i = 0; i < 2600; i++) {
    const l = 170 + Math.floor(r() * 85);
    g.strokeStyle = `rgba(${l},${l},${l},${0.25 + r() * 0.35})`;
    g.lineWidth = 0.6 + r() * 1.2;
    g.beginPath();
    if (kind === "linear") {
      const y = r() * N;
      const x = r() * N;
      g.moveTo(x - N * 0.6, y);
      g.lineTo(x + N * 0.6, y);
    } else {
      const rad = r() * N * 0.5;
      const a0 = r() * Math.PI * 2;
      g.arc(N / 2, N / 2, rad, a0, a0 + 0.6 + r() * 2.5);
    }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  if (kind === "linear") {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(0.45, 0.45);
  } else {
    // centro de la textura en (0,0) de la moneda; cubre un radio de ~1.5
    t.repeat.set(1 / 3, 1 / 3);
    t.offset.set(0.5, 0.5);
  }
  t.anisotropy = 8;
  brushTex[kind] = t;
  return t;
}
// Curvatura óptica: las caras frontales son planas, pero se inclina su normal según la distancia
// al centro, como si estuvieran apenas infladas. Así cada cara barre un degradado amplio
// (blanco → gris) en lugar de verse de un solo tono, que es lo que la hacía ver de plástico.
function pillow<M extends THREE.Material>(mat: M, k: number): M {
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vBulge;")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        float facing = smoothstep(0.55, 0.9, objectNormal.z);
        vBulge = normalMatrix * vec3(position.xy * ${k.toFixed(3)} * facing, 0.0);`,
      );
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vBulge;")
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal = normalize(normal + vBulge);");
  };
  mat.customProgramCacheKey = () => `pillow${k}`;
  return mat;
}
/*
 * Metal líquido (como el escudo de Plata): cromo casi espejo con una película tornasol cuyo grosor
 * fluye, y una superficie que ondula muy despacio. El objeto no se mueve: se mueven los reflejos.
 * Ambos mapas salen de un campo de ondas periódico (se repite sin costuras) y se desplazan cada cuadro.
 */
let liquid: { mats: THREE.MeshPhysicalMaterial[]; flow: THREE.Texture[] } | null = null;
let liquidData: { height: Uint16Array; size: number } | null = null;
/**
 * Campo de ondas en media precisión (half float): con 8 bits, cada escalón de la normal se ve
 * como un brinco en un reflejo casi espejo (eso se veía pixeleado).
 */
function liquidFields() {
  if (liquidData) return liquidData;
  const N = 384;
  const r = rand(23);
  const waves = Array.from({ length: 12 }, () => ({
    fx: Math.round((r() - 0.5) * 6),
    fy: Math.round((r() - 0.5) * 6) || 1,
    ph: r() * Math.PI * 2,
    a: 0.4 + r() * 0.6,
  }));
  const hgt = new Float32Array(N * N);
  let min = Infinity;
  let max = -Infinity;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      let v = 0;
      for (const w of waves) v += w.a * Math.sin(((w.fx * x + w.fy * y) / N) * Math.PI * 2 + w.ph);
      v = Math.sin(v * 1.2); // pliegues suaves, como líquido
      hgt[y * N + x] = v;
      if (v < min) min = v;
      if (v > max) max = v;
    }
  const H = THREE.DataUtils.toHalfFloat;
  const height = new Uint16Array(N * N * 4);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const g = (hgt[i] - min) / (max - min);
      height.set([H(g), H(g), H(g), H(1)], i * 4);
    }
  liquidData = { height, size: N };
  return liquidData;
}
// Un solo reloj para todas las ondas del metal líquido (cada objeto lo fija antes de pintarse).
const liquidFlow = { value: 0 };
function liquidMaterial(rough: number) {
  const { height, size } = liquidFields();
  const thickness = new THREE.DataTexture(height, size, size, THREE.RGBAFormat, THREE.HalfFloatType);
  thickness.wrapS = thickness.wrapT = THREE.RepeatWrapping;
  thickness.magFilter = THREE.LinearFilter;
  thickness.minFilter = THREE.LinearMipmapLinearFilter;
  thickness.generateMipmaps = true;
  thickness.repeat.set(0.1, 0.1);
  thickness.needsUpdate = true;
  const m = new THREE.MeshPhysicalMaterial({
    color: 0xf1f3f6,
    metalness: 1,
    roughness: rough,
    iridescence: 1,
    iridescenceIOR: 1.5,
    iridescenceThicknessMinimum: 220,
    iridescenceThicknessMaximum: 520,
    iridescenceThicknessMap: thickness,
    envMapIntensity: 1.6,
  });
  // Las ondas se calculan en el shader a partir de la posición del objeto (no de las UV): así
  // la superficie es una sola, continua entre la cara, el bisel y los cantos, sin costuras.
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uFlow = liquidFlow;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObj;\nvarying vec3 vAxX;\nvarying vec3 vAxY;")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vObj = position;
        vAxX = normalMatrix * vec3(1.0, 0.0, 0.0);
        vAxY = normalMatrix * vec3(0.0, 1.0, 0.0);`,
      );
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uFlow;\nvarying vec3 vObj;\nvarying vec3 vAxX;\nvarying vec3 vAxY;")
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        {
          vec2 q = vObj.xy * 1.5;
          vec2 k1 = vec2(1.0, 0.6), k2 = vec2(-0.7, 1.1), k3 = vec2(0.4, -1.3);
          vec2 g = k1 * cos(dot(q, k1) + uFlow * 0.9)
                 + k2 * 0.8 * cos(dot(q, k2) * 1.3 - uFlow * 0.7 + 1.7)
                 + k3 * 0.9 * cos(dot(q, k3) * 0.8 + uFlow * 0.5 + 4.1);
          g = g * 0.2 + vObj.xy * 0.1; // ondas + curvatura suave de conjunto
          normal = normalize(normal + vAxX * g.x + vAxY * g.y);
        }`,
      );
  };
  m.customProgramCacheKey = () => "liquid";
  liquid?.mats.push(m);
  liquid?.flow.push(thickness);
  return m;
}

const satin = () => {
  if (liquid) return liquidMaterial(0.09);
  const t = brushTexture(brush);
  return pillow(new THREE.MeshPhysicalMaterial({ color: 0xe3e5e9, metalness: 1, roughness: 0.26, roughnessMap: t, bumpMap: t, bumpScale: 0.3 }), 0.22);
};
const polished = () => {
  if (liquid) return liquidMaterial(0.07);
  const t = brushTexture(brush);
  return pillow(new THREE.MeshPhysicalMaterial({ color: 0xeceef1, metalness: 1, roughness: 0.15, roughnessMap: t, bumpMap: t, bumpScale: 0.15 }), 0.14);
};

function roundedRect(w: number, h: number, r: number, dx = 0, dy = 0) {
  const s = new THREE.Shape();
  const x = -w / 2 + dx;
  const y = -h / 2 + dy;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
const poly = (pts: [number, number][]) => {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
};
const disc = (x: number, y: number, r: number) => {
  const s = new THREE.Shape();
  s.absarc(x, y, r, 0, Math.PI * 2, false);
  return s;
};
const extrude = (shape: THREE.Shape | THREE.Shape[], depth: number, bevel: number, mat: THREE.Material) => {
  const raw = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel * 1.6,
    bevelSize: bevel * 1.2,
    bevelSegments: 20,
    curveSegments: 48,
  });
  // ExtrudeGeometry sale con sombreado plano: cada tramo del bisel es una faceta y, en metal
  // pulido, cada faceta refleja un tono distinto (se ve en escalones). Se suavizan las normales
  // entre caras vecinas y se conservan los filos reales.
  const g = toCreasedNormals(raw, Math.PI / 5);
  raw.dispose();
  // UV planas (x, y) en toda la pieza: las texturas no se cortan entre la cara y el bisel.
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i), pos.getY(i));
  g.translate(0, 0, -depth / 2);
  return new THREE.Mesh(g, mat);
};

/** Pieza en relieve: se separa hacia el frente y un poco hacia fuera de su centro. */
function addPart(b: Built, shape: THREE.Shape, z: number, depth: number, opts: { out?: number; lift?: number; spin?: number } = {}) {
  const m = extrude(shape, depth, 0.065, polished());
  m.geometry.computeBoundingBox();
  const c = new THREE.Vector3();
  m.geometry.boundingBox!.getCenter(c);
  m.position.z = z;
  b.root.add(m);
  const out = opts.out ?? 0.35;
  b.parts.push({
    obj: m,
    base: m.position.clone(),
    dir: new THREE.Vector3(c.x * out, c.y * out, opts.lift ?? 0.7),
    spin: opts.spin ?? 0,
  });
}

function tile(b: Built) {
  b.root.add(extrude(roundedRect(3.0, 3.0, 0.62), 0.26, 0.2, satin()));
}

const BUILDERS: Record<MetalKind, (b: Built) => void> = {
  software(b) {
    // cubo isométrico de tres caras separadas (el lenguaje de la S de Strok)
    tile(b);
    const y = 0.17;
    const faces: [number, number][][] = [
      [[0, 1.05 + y], [0.9, 0.55 + y], [0, 0.05 + y], [-0.9, 0.55 + y]],
      [[-0.92, 0.38 + y - 0.05], [-0.04, -0.1 + y - 0.05], [-0.04, -1.08 + y - 0.05], [-0.92, -0.6 + y - 0.05]],
      [[0.92, 0.38 + y - 0.05], [0.04, -0.1 + y - 0.05], [0.04, -1.08 + y - 0.05], [0.92, -0.6 + y - 0.05]],
    ];
    faces.forEach((f) => addPart(b, poly(f), 0.44, 0.16, { out: 0.55, lift: 0.5 }));
  },
  web(b) {
    tile(b);
    const k = 1.18;
    const frame = roundedRect(1.9 * k, 1.5 * k, 0.22 * k);
    frame.holes.push(new THREE.Path(roundedRect(1.62 * k, 1.0 * k, 0.1 * k, 0, -0.14 * k).getPoints(40)));
    addPart(b, frame, 0.44, 0.16, { out: 0, lift: 0.35 });
    addPart(b, roundedRect(0.9 * k, 0.24 * k, 0.12 * k, 0, -0.3 * k), 0.44, 0.1, { out: 0, lift: 0.85 });
    [-0.62, -0.44, -0.26].forEach((x, i) => addPart(b, disc(x * k, 0.6 * k, 0.055 * k), 0.5, 0.1, { out: 0, lift: 0.6 + i * 0.12 }));
  },
  ai(b) {
    tile(b);
    const star = (cx: number, cy: number, r: number) => {
      const s = new THREE.Shape();
      const k = r * 0.16;
      s.moveTo(cx, cy + r);
      s.bezierCurveTo(cx + k, cy + k, cx + k, cy + k, cx + r, cy);
      s.bezierCurveTo(cx + k, cy - k, cx + k, cy - k, cx, cy - r);
      s.bezierCurveTo(cx - k, cy - k, cx - k, cy - k, cx - r, cy);
      s.bezierCurveTo(cx - k, cy + k, cx - k, cy + k, cx, cy + r);
      return s;
    };
    addPart(b, star(-0.12, -0.08, 0.92), 0.44, 0.2, { out: 0, lift: 0.55, spin: 0.5 });
    addPart(b, star(0.68, 0.66, 0.36), 0.44, 0.2, { out: 0.8, lift: 1.0, spin: -1.2 });
  },
  chat(b) {
    // Una sola pieza: el cuerpo y la cola comparten contorno, sin costura entre los dos.
    const sh = new THREE.Shape();
    sh.moveTo(-0.3, -0.9);
    sh.lineTo(0.6, -0.9);
    sh.quadraticCurveTo(1.3, -0.9, 1.3, -0.2);
    sh.lineTo(1.3, 0.2);
    sh.quadraticCurveTo(1.3, 0.9, 0.6, 0.9);
    sh.lineTo(-0.6, 0.9);
    sh.quadraticCurveTo(-1.3, 0.9, -1.3, 0.2);
    sh.lineTo(-1.3, -0.2);
    sh.quadraticCurveTo(-1.3, -0.9, -0.62, -0.9);
    sh.lineTo(-0.98, -1.36);
    sh.quadraticCurveTo(-1.04, -1.5, -0.9, -1.44);
    sh.closePath();
    b.root.add(extrude(sh, 0.34, 0.22, satin()));
    // Los tres puntos son gotas (domos), no discos planos.
    [-0.62, 0, 0.62].forEach((x) => {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.23, 40, 24), polished());
      drop.scale.z = 0.7;
      drop.position.set(x, 0, 0.5);
      b.root.add(drop);
    });
  },
  coin(b) {
    b.root.add(extrude(disc(0, 0, 1.36), 0.14, 0.12, satin()));
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.07, 20, 120), polished());
    rim.position.z = 0.15;
    b.root.add(rim);
    // la S de Strok: seis piezas que se abren como rebanadas y vuelven a cerrar
    const P = [
      "0,170 57,198.5 57,258.5 0,230",
      "67,200 185,141 185,200 67,259",
      "67,130 118,104.5 179,135 97,176 67,161",
      "0,72 57,100.5 57,157.5 0,129",
      "124,71 185,40.5 185,98 155,113 124,97.5",
      "6,63 122,5 180,34 64,92",
    ];
    P.forEach((s) =>
      addPart(
        b,
        poly(s.split(" ").map((p) => {
          const [x, y] = p.split(",").map(Number);
          return [(x - 92.5) / 130, -(y - 132) / 130] as [number, number];
        })),
        0.16,
        0.1,
        { out: 0.7, lift: 0.55 },
      ),
    );
  },
};

/** Objetos con metal líquido tornasol (el resto, plata satinada cepillada). */
const LIQUID: MetalKind[] = ["chat", "coin"];

export function buildObject(kind: MetalKind): Built {
  const b: Built = { root: new THREE.Group(), parts: [] };
  brush = kind === "coin" ? "radial" : "linear";
  const flow: THREE.Texture[] = [];
  liquid = LIQUID.includes(kind) ? { mats: [], flow } : null;
  BUILDERS[kind](b);
  liquid = null;
  brush = "linear";
  if (flow.length) {
    // la película y las ondas fluyen en direcciones distintas y a distinta velocidad
    b.tick = (t) => {
      liquidFlow.value = t * 0.6;
      for (const tex of flow) tex.offset.set(t * 0.012, -t * 0.017);
    };
  }
  return b;
}

export function disposeObject(root: THREE.Object3D) {
  root.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
}
