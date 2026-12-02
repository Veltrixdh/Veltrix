import * as THREE from "three";
import { GREEN, LIME, createStage } from "../stage";

export function mountOcean(container: HTMLElement) {
  const stage = createStage(container, {
    fov: 45,
    camera: [0, 4.2, 14],
    bloom: { strength: 0.8, radius: 0.5, threshold: 0.3 },
  });
  const { scene, camera } = stage;
  camera.lookAt(0, -1, 0);

  const small = stage.size.width < 900;
  const X = small ? 110 : 180;
  const Z = small ? 70 : 90;
  const spacing = 0.22;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(X * Z * 3);
  const col = new Float32Array(X * Z * 3);
  for (let i = 0; i < X; i++)
    for (let j = 0; j < Z; j++) {
      const k = (i * Z + j) * 3;
      pos[k] = (i - X / 2) * spacing;
      pos[k + 2] = (j - Z / 2) * spacing;
    }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const points = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ size: 0.05, vertexColors: true, transparent: true, depthWrite: false }),
  );
  points.position.y = -4.6;
  scene.add(points);

  const cA = new THREE.Color(0x0b3d22);
  const cB = new THREE.Color(GREEN);
  const cC = new THREE.Color(LIME);
  const c = new THREE.Color();
  const mouse = { x: 0, z: 0, tx: 0, tz: 0, power: 0 };

  const onMove = (e: PointerEvent) => {
    const r = container.getBoundingClientRect();
    mouse.tx = (((e.clientX - r.left) / r.width) * 2 - 1) * (X * spacing * 0.4);
    mouse.tz = (((e.clientY - r.top) / r.height) * 2 - 1) * (Z * spacing * 0.3);
    mouse.power = 1;
  };
  container.addEventListener("pointermove", onMove);

  stage.onTick((t) => {
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.z += (mouse.tz - mouse.z) * 0.06;
    mouse.power *= 0.985;
    for (let i = 0; i < X; i++)
      for (let j = 0; j < Z; j++) {
        const k = (i * Z + j) * 3;
        const x = pos[k];
        const z = pos[k + 2];
        const dx = x - mouse.x;
        const dz = z - mouse.z;
        const ripple = Math.exp(-(dx * dx + dz * dz) * 0.08) * Math.sin(Math.sqrt(dx * dx + dz * dz) * 2 - t * 4) * 0.8 * mouse.power;
        const y =
          Math.sin(x * 0.35 + t) * 0.6 + Math.cos(z * 0.45 + t * 0.8) * 0.5 + Math.sin((x + z) * 0.2 + t * 0.5) * 0.4 + ripple;
        pos[k + 1] = y;
        const h = (y + 1.5) / 3;
        if (h < 0.5) c.copy(cA).lerp(cB, Math.max(0, h * 2));
        else c.copy(cB).lerp(cC, Math.min(1, (h - 0.5) * 2));
        col[k] = c.r;
        col[k + 1] = c.g;
        col[k + 2] = c.b;
      }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
  });

  return {
    dispose: () => {
      container.removeEventListener("pointermove", onMove);
      stage.dispose();
    },
  };
}
