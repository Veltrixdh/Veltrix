import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { GREEN, LIME, createStage, greenMetal, starfield } from "../stage";

export type ProcessController = { setStep: (i: number) => void; dispose: () => void };

export function mountProcess(container: HTMLElement): ProcessController {
  const stage = createStage(container, {
    ortho: 7.6,
    camera: [10, 8.5, 10],
    background: 0x040705,
    bloom: { strength: 0.5, radius: 0.45, threshold: 0.7 },
  });
  const { scene } = stage;
  const tower = new THREE.Group();
  scene.add(tower);

  const LAYERS = 4;
  const layers: { group: THREE.Group; y: number; anim: number }[] = [];
  const darkMat = () =>
    new THREE.MeshPhysicalMaterial({ color: 0x0f1a14, metalness: 0.6, roughness: 0.25, clearcoat: 1, transparent: true });

  for (let i = 0; i < LAYERS; i++) {
    const group = new THREE.Group();
    const slab = new THREE.Mesh(new RoundedBoxGeometry(5.2, 0.55, 5.2, 6, 0.14), darkMat());
    group.add(slab);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(5.2, 0.55, 5.2)),
      new THREE.LineBasicMaterial({ color: GREEN, transparent: true, opacity: 0.4 }),
    );
    group.add(edges);
    for (let k = 0; k < 6; k++) {
      const chip = new THREE.Mesh(
        new RoundedBoxGeometry(0.7, 0.18, 0.7, 3, 0.05),
        new THREE.MeshBasicMaterial({ color: k % 2 ? GREEN : 0x1d2a23, transparent: true }),
      );
      chip.position.set(-1.8 + (k % 3) * 1.8, 0.37, -1 + Math.floor(k / 3) * 2);
      group.add(chip);
    }
    group.userData = { slab, edges };
    const y = i * 1.25 - 1.6;
    group.position.y = y + 6;
    tower.add(group);
    layers.push({ group, y, anim: 0 });
  }

  const beams = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 5, 8),
      new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.7 }),
    );
    b.position.set(i < 2 ? -2.45 : 2.45, 0.4, i % 2 ? -2.45 : 2.45);
    beams.add(b);
  }
  tower.add(beams);

  const grid = new THREE.GridHelper(40, 40, 0x1a2a20, 0x0f1813);
  grid.position.y = -2.2;
  scene.add(grid, starfield(400, [24, 12, 24], 0.04, GREEN, 0.5));
  scene.add(new THREE.AmbientLight(0xffffff, 0.1));
  const d = new THREE.DirectionalLight(0xffffff, 1.5);
  d.position.set(5, 10, 3);
  const pl = new THREE.PointLight(GREEN, 15, 20);
  pl.position.set(0, 4, 1);
  scene.add(d, pl);

  const activeMat = greenMetal({ emissiveIntensity: 0.4 });
  let step = 0;

  const layout = () => {
    const wide = stage.size.width / stage.size.height > 1.2;
    tower.position.set(wide ? 3.4 : 0, wide ? 1.4 : 0.6, wide ? -3.4 : 0);
  };
  layout();
  stage.onResize(layout);

  stage.onTick((t, dt) => {
    tower.rotation.y = Math.sin(t * 0.3) * 0.15;
    layers.forEach((l, i) => {
      const target = i <= step ? 1 : 0;
      l.anim += (target - l.anim) * Math.min(1, dt * 6);
      const a = l.anim;
      l.group.position.y = l.y + (1 - a) * 4;
      const { slab, edges } = l.group.userData as { slab: THREE.Mesh; edges: THREE.LineSegments };
      const isActive = i === step;
      slab.material = isActive ? activeMat : slab.material === activeMat ? darkMat() : slab.material;
      const mats = l.group.children.map((c) => (c as THREE.Mesh).material as THREE.Material);
      mats.forEach((m) => {
        if (m !== activeMat) m.opacity = a;
      });
      (edges.material as THREE.LineBasicMaterial).color.set(isActive ? LIME : GREEN);
      (edges.material as THREE.LineBasicMaterial).opacity = a * (isActive ? 0.9 : 0.35);
      l.group.visible = a > 0.02;
    });
    beams.scale.y = 0.3 + (step / (LAYERS - 1)) * 0.7;
  });

  return {
    setStep: (i) => (step = Math.max(0, Math.min(LAYERS - 1, i))),
    dispose: () => stage.dispose(),
  };
}
