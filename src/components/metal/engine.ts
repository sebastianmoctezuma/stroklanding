import * as THREE from "three";
import { buildObject, makeEnvironment, type Built, type MetalKind } from "./scene";

/*
 * Un solo motor WebGL para todos los objetos de metal de la página.
 * - Un contexto, un entorno (PMREM) y una compilación de shaders, sin importar cuántos objetos haya.
 * - Cada objeto pinta en su propio <canvas> 2D: el motor dibuja su cuadro en una esquina del
 *   canvas WebGL y lo copia con drawImage.
 * - Vive a nivel de módulo, así que sobrevive al cambio de idioma (que vuelve a montar la página):
 *   los objetos ya construidos se reutilizan y no hay trabajo pesado al cambiar.
 */

export type Instance = {
  kind: MetalKind;
  canvas: HTMLCanvasElement;
  phase: number;
  visible: boolean;
  onFirstFrame: () => void;
  // estado interno
  drawn?: boolean;
};

type Engine = {
  renderer: THREE.WebGLRenderer;
  envs: { dark?: THREE.Texture; light?: THREE.Texture };
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  pivot: THREE.Group;
  objects: Map<MetalKind, Built>;
  bufW: number;
  bufH: number;
};

let engine: Engine | null | undefined; // undefined: sin crear; null: sin WebGL
const instances = new Set<Instance>();
let raf = 0;
let last = 0;
let clock = 0;
const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function getEngine(): Engine | null {
  if (engine !== undefined) return engine;
  try {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.setScissorTest(true);
    const scene = new THREE.Scene();
    const pivot = new THREE.Group();
    scene.add(pivot);
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 7.4);
    engine = { renderer, envs: {}, scene, camera, pivot, objects: new Map(), bufW: 0, bufH: 0 };
    // Al cambiar de tema se vuelve a pintar (también los cuadros fijos de movimiento reducido).
    new MutationObserver(() => {
      for (const inst of instances) inst.drawn = false;
      kick();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  } catch {
    engine = null;
  }
  return engine;
}

/** El sitio es oscuro salvo que <html> tenga data-theme="light". */
function applyTheme(e: Engine) {
  const dark = document.documentElement.getAttribute("data-theme") !== "light";
  const key = dark ? "dark" : "light";
  const env = (e.envs[key] ??= makeEnvironment(e.renderer, dark));
  if (e.scene.environment !== env) e.scene.environment = env;
  e.renderer.toneMappingExposure = dark ? 1.0 : 1.05;
}

function draw(e: Engine, inst: Instance) {
  const c = inst.canvas;
  const rect = c.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cw = Math.max(1, Math.round(rect.width * dpr));
  const ch = Math.max(1, Math.round(rect.height * dpr));
  if (c.width !== cw || c.height !== ch) {
    c.width = cw;
    c.height = ch;
  }
  // Supermuestreo: se renderiza más grande y se reduce al copiar; quita los escalones de los
  // brillos finos en los cantos (el MSAA solo suaviza la silueta, no los reflejos).
  const ss = dpr >= 2 ? 1.5 : 2;
  const w = Math.round(cw * ss);
  const h = Math.round(ch * ss);
  if (w > e.bufW || h > e.bufH) {
    e.bufW = Math.max(e.bufW, w);
    e.bufH = Math.max(e.bufH, h);
    e.renderer.setSize(e.bufW, e.bufH, false);
  }

  let built = e.objects.get(inst.kind);
  if (!built) {
    built = buildObject(inst.kind);
    e.objects.set(inst.kind, built);
  }
  e.pivot.clear();
  e.pivot.add(built.root);

  // pose: movimiento mínimo (flota y se balancea apenas). Lo vivo lo da el reflejo: el estudio gira
  // despacio y una tira de luz barre la superficie de lado a lado.
  const still = reduce();
  const t = clock + inst.phase;
  const s = still ? 0 : 1;
  e.pivot.position.y = Math.sin(t * 0.7) * 0.04 * s;
  e.pivot.rotation.set(
    -0.2 + Math.sin(t * 0.5) * 0.025 * s,
    0.45 + Math.sin(t * 0.33) * 0.08 * s,
    -0.06 + Math.sin(t * 0.4) * 0.012 * s,
  );
  built.tick?.(t);
  e.scene.environmentRotation.set(0, still ? 0.2 : Math.sin(t * 0.32) * 0.55, 0);

  // render en la esquina inferior izquierda del búfer y copia al canvas del objeto
  e.camera.aspect = w / h;
  e.camera.updateProjectionMatrix();
  e.renderer.setViewport(0, 0, w, h);
  e.renderer.setScissor(0, 0, w, h);
  e.renderer.clear();
  e.renderer.render(e.scene, e.camera);
  const ctx = c.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, cw, ch);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(e.renderer.domElement, 0, e.bufH - h, w, h, 0, 0, cw, ch);
  if (!inst.drawn) {
    inst.drawn = true;
    inst.onFirstFrame();
  }
}

function frame(now: number) {
  raf = 0;
  const e = getEngine();
  if (!e) return;
  const dt = last ? Math.min(0.07, (now - last) / 1000) : 0;
  last = now;
  clock += dt;
  const still = reduce();
  let any = false;
  applyTheme(e);
  for (const inst of instances) {
    if (!inst.visible) continue;
    if (still && inst.drawn) continue;
    draw(e, inst);
    any = true;
  }
  if (any && !still && !document.hidden) raf = requestAnimationFrame(frame);
  else last = 0;
}

export function kick() {
  if (raf || document.hidden) return;
  raf = requestAnimationFrame(frame);
}

export function register(inst: Instance) {
  instances.add(inst);
  if (getEngine() === null) return false;
  kick();
  return true;
}

export function unregister(inst: Instance) {
  instances.delete(inst);
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => !document.hidden && kick());
}
