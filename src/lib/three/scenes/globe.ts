import * as THREE from "three";
import { GREEN, LIME, createStage, starfield } from "../stage";

export function mountGlobe(container: HTMLElement) {
  const stage = createStage(container, {
    fov: 30,
    camera: [0, 0, 23],
    bloom: { strength: 0.55, radius: 0.45, threshold: 0.6 },
  });
  const { scene } = stage;
  const R = 4;
  const root = new THREE.Group();
  const globe = new THREE.Group();
  root.add(globe);
  scene.add(root);

  globe.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(R * 0.985, 64, 64),
      new THREE.MeshPhysicalMaterial({ color: 0x040806, roughness: 0.9, envMapIntensity: 0 }),
    ),
  );

  // Stylised land masses from a fibonacci sphere.
  const n = 11000;
  const pts: number[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = Math.PI * (3 - Math.sqrt(5)) * i;
    const x = Math.cos(th) * r;
    const z = Math.sin(th) * r;
    const lat = Math.asin(y);
    const lon = Math.atan2(z, x);
    const land = Math.sin(lon * 3 + 1) * Math.cos(lat * 2.2) + Math.sin(lon * 1.3 - lat * 3) * 0.7;
    if (land > 0.05) pts.push(x * R, y * R, z * R);
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  globe.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: GREEN, size: 0.045, transparent: true, opacity: 0.9 })));

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.03, 64, 64),
    new THREE.ShaderMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: { c: { value: new THREE.Color(GREEN) } },
      vertexShader:
        "varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "uniform vec3 c;varying vec3 n;void main(){float i=pow(1.-abs(dot(n,vec3(0,0,1.))),3.5);gl_FragColor=vec4(c,i*.9);}",
    }),
  );
  root.add(atmosphere);

  const ll = (la: number, lo: number) => {
    const a = (la * Math.PI) / 180;
    const o = (lo * Math.PI) / 180;
    return new THREE.Vector3(Math.cos(a) * Math.cos(o) * R, Math.sin(a) * R, -Math.cos(a) * Math.sin(o) * R);
  };
  const home = ll(4.7, -74);
  const destinations: [number, number][] = [
    [19.4, -99.1],
    [-12, -77],
    [-34.6, -58.4],
    [-23.5, -46.6],
    [40.4, -3.7],
    [25.8, -80.2],
    [9, -79.5],
  ];
  const arcMat = new THREE.MeshBasicMaterial({ color: LIME, transparent: true });
  const arcs: THREE.Mesh[] = [];
  for (const [a, b] of destinations) {
    const e = ll(a, b);
    const mid = home.clone().add(e).multiplyScalar(0.5);
    mid.setLength(R + home.distanceTo(e) * 0.35);
    const curve = new THREE.QuadraticBezierCurve3(home, mid, e);
    const geo = new THREE.TubeGeometry(curve, 64, 0.018, 8);
    const arc = new THREE.Mesh(geo, arcMat);
    arcs.push(arc);
    globe.add(arc);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: LIME }));
    dot.position.copy(e);
    globe.add(dot);
  }
  const homeDot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  homeDot.position.copy(home);
  const homeRing = new THREE.Mesh(
    new THREE.RingGeometry(0.22, 0.26, 48),
    new THREE.MeshBasicMaterial({ color: GREEN, side: THREE.DoubleSide, transparent: true }),
  );
  homeRing.position.copy(home.clone().multiplyScalar(1.01));
  homeRing.lookAt(home.clone().multiplyScalar(2));
  globe.add(homeDot, homeRing);
  globe.rotation.x = 0.05;
  scene.add(starfield(600, [40, 24, 10], 0.04, GREEN, 0.5));

  const layout = () => {
    const wide = stage.size.width / stage.size.height > 1.2;
    root.position.set(wide ? 3.6 : 0, wide ? 0 : -1.2, 0);
  };
  layout();
  stage.onResize(layout);

  stage.onTick((t) => {
    globe.rotation.y = -0.85 + Math.sin(t * 0.15) * 0.35;
    const pulse = (t * 0.8) % 1;
    homeRing.scale.setScalar(1 + pulse * 2.5);
    (homeRing.material as THREE.MeshBasicMaterial).opacity = 1 - pulse;
    arcs.forEach((arc, i) => {
      const count = arc.geometry.index ? arc.geometry.index.count : 0;
      const p = Math.min(1, ((t * 0.5 + i * 0.13) % 2.2) / 1.2);
      arc.geometry.setDrawRange(0, Math.floor(count * p));
    });
  });

  return { dispose: () => stage.dispose() };
}
