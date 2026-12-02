import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

export const GREEN = 0x2bff88;
export const LIME = 0xc6ff3d;
export const DEEP = 0x0b3d22;
export const BG = 0x030504;

export type Tick = (time: number, delta: number) => void;

export type StageOptions = {
  fov?: number;
  camera?: [number, number, number];
  /** Half-height of an orthographic frustum. Uses a perspective camera when omitted. */
  ortho?: number;
  background?: number;
  environment?: number;
  bloom?: { strength: number; radius: number; threshold: number };
  fog?: [near: number, far: number];
  exposure?: number;
};

export type Stage = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera | THREE.OrthographicCamera;
  renderer: THREE.WebGLRenderer;
  bloom: UnrealBloomPass;
  size: { width: number; height: number };
  reducedMotion: boolean;
  onTick: (fn: Tick) => void;
  onResize: (fn: (w: number, h: number) => void) => void;
  dispose: () => void;
};

export function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function createStage(container: HTMLElement, opts: StageOptions = {}): Stage {
  const {
    fov = 35,
    camera: camPos = [0, 0, 10],
    ortho,
    background = BG,
    environment = 0.4,
    bloom: bloomOpts = { strength: 0.55, radius: 0.45, threshold: 0.7 },
    fog,
    exposure = 0.95,
  } = opts;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = { width: container.clientWidth || 1, height: container.clientHeight || 1 };

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setSize(size.width, size.height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  scene.environmentIntensity = environment;
  if (fog) scene.fog = new THREE.Fog(background, fog[0], fog[1]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  pmrem.dispose();

  const aspect = size.width / size.height;
  const camera = ortho
    ? new THREE.OrthographicCamera(-ortho * aspect, ortho * aspect, ortho, -ortho, 0.1, 200)
    : new THREE.PerspectiveCamera(fov, aspect, 0.1, 400);
  camera.position.set(...camPos);
  camera.lookAt(0, 0, 0);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(size.width / 2, size.height / 2),
    bloomOpts.strength,
    bloomOpts.radius,
    bloomOpts.threshold,
  );
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const ticks: Tick[] = [];
  const resizers: ((w: number, h: number) => void)[] = [];
  const timer = new THREE.Timer();
  let elapsed = 0;
  let visible = true;
  let frame = 0;

  const render = () => composer.render();

  const loop = () => {
    frame = requestAnimationFrame(loop);
    timer.update();
    if (!visible || document.hidden) return;
    const delta = Math.min(timer.getDelta(), 0.05);
    elapsed += delta;
    for (const t of ticks) t(elapsed, delta);
    render();
  };

  const resize = () => {
    size.width = container.clientWidth || 1;
    size.height = container.clientHeight || 1;
    const a = size.width / size.height;
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.aspect = a;
    } else if (ortho) {
      camera.left = -ortho * a;
      camera.right = ortho * a;
    }
    camera.updateProjectionMatrix();
    renderer.setSize(size.width, size.height);
    composer.setSize(size.width, size.height);
    bloom.resolution.set(size.width / 2, size.height / 2);
    for (const r of resizers) r(size.width, size.height);
    if (reducedMotion) render();
  };

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), {
    rootMargin: "100px",
  });
  io.observe(container);

  if (reducedMotion) {
    // One still frame: run every tick once at a settled time.
    requestAnimationFrame(() => {
      for (const t of ticks) t(8, 0.016);
      render();
    });
  } else {
    frame = requestAnimationFrame(loop);
  }

  return {
    scene,
    camera,
    renderer,
    bloom,
    size,
    reducedMotion,
    onTick: (fn) => ticks.push(fn),
    onResize: (fn) => resizers.push(fn),
    dispose: () => {
      cancelAnimationFrame(frame);
      timer.dispose();
      ro.disconnect();
      io.disconnect();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
      envTexture.dispose();
      composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

/** Veltrix "V" outline (logo proportions), centered geometry. */
export function createVGeometry(depth = 1.6, bevel = 0.3) {
  const v = new THREE.Shape();
  const pts: [number, number][] = [
    [0, 0],
    [2.8, 0],
    [5, -4.6],
    [7.2, 0],
    [10, 0],
    [5.8, -8.8],
    [4.2, -8.8],
  ];
  pts.forEach(([x, y], i) => (i ? v.lineTo(x, y) : v.moveTo(x, y)));
  v.closePath();
  const geo = new THREE.ExtrudeGeometry(v, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.75,
    bevelSegments: 10,
    curveSegments: 4,
  });
  geo.center();
  return geo;
}

/** Diagonal bar that cuts the V in the logo. */
export function createVBarGeometry(depth = 2.1) {
  const s = new THREE.Shape();
  const pts: [number, number][] = [
    [0, 0],
    [7.4, 1.9],
    [6.6, 0.5],
    [-0.4, -1.4],
  ];
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.1,
    bevelSegments: 6,
  });
  geo.center();
  return geo;
}

export function greenMetal(opts: Partial<THREE.MeshPhysicalMaterialParameters> = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: 0x22d474,
    metalness: 0.85,
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    iridescence: 0.8,
    iridescenceIOR: 1.4,
    emissive: DEEP,
    emissiveIntensity: 0.5,
    envMapIntensity: 1.2,
    ...opts,
  });
}

export function blackMetal(opts: Partial<THREE.MeshPhysicalMaterialParameters> = {}) {
  return new THREE.MeshPhysicalMaterial({
    color: 0x0b0f0d,
    metalness: 1,
    roughness: 0.2,
    clearcoat: 1,
    envMapIntensity: 1.3,
    ...opts,
  });
}

export function starfield(count: number, spread: [number, number, number], size = 0.03, color = GREEN, opacity = 0.6) {
  const g = new THREE.BufferGeometry();
  const p = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    p[i * 3] = (Math.random() - 0.5) * spread[0];
    p[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
    p[i * 3 + 2] = (Math.random() - 0.5) * spread[2];
  }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  return new THREE.Points(
    g,
    new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false }),
  );
}

export const easeOutBack = (x: number) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
