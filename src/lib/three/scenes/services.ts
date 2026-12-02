import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { GREEN, LIME, blackMetal, createStage, greenMetal, starfield } from "../stage";

export type ServicesController = { setActive: (i: number) => void; dispose: () => void };

const glow = (color = GREEN, opacity = 1) =>
  new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity });

function webObject() {
  const g = new THREE.Group();
  const win = new THREE.Mesh(new RoundedBoxGeometry(4.2, 2.9, 0.22, 6, 0.12), blackMetal());
  g.add(win);
  const bar = new THREE.Mesh(new RoundedBoxGeometry(4.2, 0.36, 0.24, 4, 0.1), greenMetal({ emissiveIntensity: 0.3 }));
  bar.position.y = 1.27;
  g.add(bar);
  const lines: [number, number, number, number][] = [
    [-1.5, 0.6, 1.2, GREEN],
    [-0.9, 0.25, 1.9, LIME],
    [-1.2, -0.1, 1.5, GREEN],
    [-0.6, -0.45, 2.3, GREEN],
    [-1.4, -0.8, 1.0, LIME],
  ];
  for (const [x, y, w, c] of lines) {
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, 0.13, 0.08, 2, 0.04), glow(c, 0.9));
    m.position.set(x + w / 2 - 0.4, y, 0.16);
    g.add(m);
  }
  const tag = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.9, 0.3, 4, 0.12), greenMetal());
  tag.position.set(1.9, -1.3, 0.6);
  g.add(tag);
  g.rotation.set(0.15, -0.5, 0.05);
  return g;
}

function mobileObject() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(2, 4, 0.26, 8, 0.3), blackMetal());
  g.add(body);
  const screen = new THREE.Mesh(
    new RoundedBoxGeometry(1.76, 3.7, 0.02, 4, 0.2),
    new THREE.MeshPhysicalMaterial({ color: 0x07130c, emissive: 0x0b3d22, emissiveIntensity: 0.6, roughness: 0.1, clearcoat: 1 }),
  );
  screen.position.z = 0.14;
  g.add(screen);
  for (let i = 0; i < 4; i++) {
    const right = i % 2 === 1;
    const m = new THREE.Mesh(new RoundedBoxGeometry(right ? 0.9 : 1.1, 0.34, 0.04, 3, 0.12), glow(right ? GREEN : 0x1d3a29));
    m.position.set(right ? 0.32 : -0.22, 1.1 - i * 0.55, 0.17);
    g.add(m);
  }
  const btn = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.3, 0.05, 3, 0.14), glow(LIME));
  btn.position.set(0, -1.45, 0.17);
  g.add(btn);
  g.rotation.set(0.1, -0.55, 0.08);
  return g;
}

function aiObject() {
  const g = new THREE.Group();
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.4, 0.42, 280, 40, 2, 3), greenMetal({ emissiveIntensity: 0.4 }));
  g.add(knot);
  const ico = new THREE.IcosahedronGeometry(3.1, 1);
  g.add(new THREE.Mesh(ico, new THREE.MeshBasicMaterial({ color: GREEN, wireframe: true, transparent: true, opacity: 0.16 })));
  const seen = new Set<string>();
  const p = ico.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(2)},${p.getY(i).toFixed(2)},${p.getZ(i).toFixed(2)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const big = seen.size % 4 === 0;
    const n = new THREE.Mesh(new THREE.SphereGeometry(big ? 0.08 : 0.045, 12, 12), glow(big ? LIME : GREEN));
    n.position.set(p.getX(i), p.getY(i), p.getZ(i));
    g.add(n);
  }
  g.userData.spin = knot;
  return g;
}

function cloudObject() {
  const g = new THREE.Group();
  const mat = greenMetal({ roughness: 0.25 });
  const blobs: [number, number, number, number][] = [
    [0, 0.2, 0, 1.25],
    [-1.25, -0.2, 0.1, 0.9],
    [1.25, -0.25, 0, 0.95],
    [-0.5, 0.9, -0.2, 0.85],
    [0.6, 0.75, 0.1, 0.8],
  ];
  for (const [x, y, z, r] of blobs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 48), mat);
    m.position.set(x, y, z);
    g.add(m);
  }
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new RoundedBoxGeometry(1.1, 0.32, 0.8, 3, 0.08), blackMetal());
    s.position.set(-1.3 + i * 1.3, -2.1, 0);
    g.add(s);
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.02), glow(i === 1 ? LIME : GREEN));
    led.position.set(-1.3 + i * 1.3, -2.1, 0.41);
    g.add(led);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 6), glow(GREEN, 0.6));
    beam.position.set(-1.3 + i * 1.3, -1.35, 0);
    g.add(beam);
  }
  g.rotation.x = 0.15;
  return g;
}

function uxObject() {
  const g = new THREE.Group();
  const mats = [blackMetal(), new THREE.MeshPhysicalMaterial({ color: 0x0f1a14, metalness: 0.4, roughness: 0.3, clearcoat: 1 }), greenMetal()];
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new RoundedBoxGeometry(3.4, 2.3, 0.08, 4, 0.18), mats[i]);
    m.position.set(i * 0.55 - 0.55, i * 0.45 - 0.45, i * 0.7 - 0.7);
    g.add(m);
  }
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 32), glow(LIME));
  dot.position.set(1.2, 0.9, 0.9);
  g.add(dot);
  const btn = new THREE.Mesh(new RoundedBoxGeometry(1.2, 0.36, 0.1, 3, 0.16), glow(0x03140a));
  btn.position.set(0.1, -0.1, 0.78);
  g.add(btn);
  g.rotation.set(-0.35, -0.6, 0);
  return g;
}

function securityObject() {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(0, 1.6);
  s.bezierCurveTo(0.8, 1.2, 1.5, 1.2, 1.6, 1.15);
  s.bezierCurveTo(1.6, -0.6, 0.9, -1.4, 0, -1.9);
  s.bezierCurveTo(-0.9, -1.4, -1.6, -0.6, -1.6, 1.15);
  s.bezierCurveTo(-1.5, 1.2, -0.8, 1.2, 0, 1.6);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.15, bevelSize: 0.12, bevelSegments: 8, curveSegments: 32 });
  geo.center();
  g.add(new THREE.Mesh(geo, greenMetal()));
  const check = new THREE.Shape();
  check.moveTo(-0.7, 0.05);
  check.lineTo(-0.2, -0.45);
  check.lineTo(0.75, 0.6);
  check.lineTo(0.55, 0.78);
  check.lineTo(-0.2, -0.05);
  check.lineTo(-0.5, -0.15);
  check.closePath();
  const cGeo = new THREE.ExtrudeGeometry(check, { depth: 0.2, bevelEnabled: false });
  cGeo.center();
  const c = new THREE.Mesh(cGeo, blackMetal());
  c.position.z = 0.45;
  g.add(c);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.012, 8, 128), glow(LIME, 0.6));
  g.add(ring);
  g.userData.ring = ring;
  g.rotation.set(0.05, -0.4, 0);
  return g;
}

export function mountServices(container: HTMLElement): ServicesController {
  const stage = createStage(container, {
    fov: 32,
    camera: [0, 0, 15],
    background: 0x06100b,
    bloom: { strength: 0.5, radius: 0.45, threshold: 0.72 },
  });
  const { scene } = stage;
  const objects = [webObject(), mobileObject(), aiObject(), cloudObject(), uxObject(), securityObject()];
  const holder = new THREE.Group();
  scene.add(holder);
  objects.forEach((o, i) => {
    o.userData.base = o.rotation.clone();
    o.userData.s = i === 0 ? 1 : 0;
    o.scale.setScalar(o.userData.s);
    o.visible = i === 0;
    holder.add(o);
  });

  const l1 = new THREE.PointLight(LIME, 20, 20);
  l1.position.set(3, 3, 4);
  const l2 = new THREE.PointLight(GREEN, 25, 20);
  l2.position.set(-4, -2, 2);
  const d = new THREE.DirectionalLight(0xffffff, 1.2);
  d.position.set(-2, 4, 5);
  scene.add(l1, l2, d, starfield(600, [16, 16, 10], 0.03, GREEN, 0.5));

  let active = 0;
  const pointer = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    const r = container.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  };
  container.addEventListener("pointermove", onMove);

  stage.onTick((t) => {
    objects.forEach((o, i) => {
      const target = i === active ? 1 : 0;
      o.userData.s += (target - o.userData.s) * 0.09;
      const s = o.userData.s;
      o.visible = s > 0.01;
      o.scale.setScalar(Math.max(0.0001, s));
      const base = o.userData.base as THREE.Euler;
      o.rotation.set(
        base.x + pointer.y * 0.2 + Math.sin(t * 0.6) * 0.05,
        base.y + pointer.x * 0.35 + Math.sin(t * 0.4) * 0.25 + (1 - s) * 1.5,
        base.z,
      );
      o.position.y = Math.sin(t * 0.9 + i) * 0.12;
      if (o.userData.spin) (o.userData.spin as THREE.Object3D).rotation.y = t * 0.4;
      if (o.userData.ring) (o.userData.ring as THREE.Object3D).rotation.set(1.2, t * 0.3, 0);
    });
  });

  return {
    setActive: (i) => (active = i),
    dispose: () => {
      container.removeEventListener("pointermove", onMove);
      stage.dispose();
    },
  };
}
