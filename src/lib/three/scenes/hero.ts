import * as THREE from "three";
import { SimplexNoise } from "three/addons/math/SimplexNoise.js";
import {
  GREEN,
  LIME,
  blackMetal,
  clamp01,
  createStage,
  createVBarGeometry,
  createVGeometry,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  greenMetal,
  starfield,
} from "../stage";

export type HeroPhase = "bubble" | "burst" | "reform";

export type HeroController = {
  replay: () => void;
  dispose: () => void;
};

const NOISE_GLSL = /* glsl */ `
uniform float uTime;
uniform float uAmp;
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
vec3 displace(vec3 p){
  float n=snoise(p*1.1+vec3(uTime*0.25))*0.55+snoise(p*2.6+vec3(uTime*0.4,-uTime*0.3,uTime*0.2))*0.14;
  return p*(1.0+n*uAmp);
}
`;

export function mountHero(container: HTMLElement): HeroController {
  const stage = createStage(container, {
    fov: 30,
    camera: [0, 0, 16],
    environment: 0.45,
    bloom: { strength: 0.45, radius: 0.5, threshold: 0.85 },
  });
  const { scene, camera, bloom } = stage;
  const isSmall = () => stage.size.width < 900;
  const particleCount = isSmall() ? 2200 : 4200;

  /* ---------- Root (positioned per layout) ---------- */
  const root = new THREE.Group();
  scene.add(root);
  const tilt = new THREE.Group();
  root.add(tilt);

  /* ---------- Liquid bubble ---------- */
  const R = 2.9;
  const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.3 } };
  const blobMat = new THREE.MeshPhysicalMaterial({
    color: 0x15b862,
    metalness: 1,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: 0.9,
    iridescenceIOR: 1.5,
    iridescenceThicknessMinimum: 250,
    iridescenceThicknessMaximum: 650,
  });
  blobMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uAmp = uniforms.uAmp;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${NOISE_GLSL}`)
      .replace(
        "#include <beginnormal_vertex>",
        /* glsl */ `
        vec3 sp = normalize(position);
        vec3 tng = normalize(cross(sp, abs(sp.y) < 0.99 ? vec3(0.0,1.0,0.0) : vec3(1.0,0.0,0.0)));
        vec3 btg = normalize(cross(sp, tng));
        vec3 d0 = displace(sp);
        vec3 d1 = displace(normalize(sp + tng * 0.01));
        vec3 d2 = displace(normalize(sp + btg * 0.01));
        vec3 objectNormal = normalize(cross(d1 - d0, d2 - d0));
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3( tangent.xyz );
        #endif
        `,
      )
      .replace("#include <begin_vertex>", "vec3 transformed = d0;");
  };
  const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1, isSmall() ? 48 : 72), blobMat);
  blob.scale.setScalar(R);
  tilt.add(blob);

  // Satellites + halo rings
  const satMat = new THREE.MeshPhysicalMaterial({
    color: 0x15b862,
    metalness: 1,
    roughness: 0.15,
    clearcoat: 1,
    iridescence: 0.9,
  });
  const sat1 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 48, 48), satMat);
  sat1.position.set(-4.4, 2.6, 1);
  const sat2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 32, 32), satMat);
  sat2.position.set(4.4, -2.8, 1.5);
  root.add(sat1, sat2);

  const ringMat = (color: number, opacity: number) =>
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity });
  const halo1 = new THREE.Mesh(new THREE.TorusGeometry(5.3, 0.01, 8, 256), ringMat(GREEN, 0.5));
  halo1.rotation.x = 1.35;
  const halo2 = new THREE.Mesh(new THREE.TorusGeometry(6.1, 0.006, 8, 256), ringMat(LIME, 0.35));
  halo2.rotation.set(1.2, 0.3, 0);
  root.add(halo1, halo2);

  /* ---------- Veltrix V ---------- */
  const logo = new THREE.Group();
  const vGeo = createVGeometry(1.6, 0.32);
  const vMesh = new THREE.Mesh(vGeo, greenMetal());
  const vEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(vGeo, 30),
    new THREE.LineBasicMaterial({ color: LIME, transparent: true, opacity: 0.55 }),
  );
  const bar = new THREE.Mesh(createVBarGeometry(2.1), blackMetal());
  bar.position.set(0, -0.2, 0.2);
  logo.add(vMesh, vEdges, bar);
  logo.scale.setScalar(0);
  logo.visible = false;
  tilt.add(logo);
  const LOGO_SCALE = 0.3;

  /* ---------- Burst particles ---------- */
  const N = particleCount;
  const pGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const start = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  const snap = new Float32Array(N * 3);
  const orbit = new Float32Array(N * 4); // angle, radius, y, speed
  const palette = [new THREE.Color(GREEN), new THREE.Color(LIME), new THREE.Color(0xe9fff1)];
  for (let i = 0; i < N; i++) {
    const c = palette[Math.random() < 0.62 ? 0 : Math.random() < 0.75 ? 1 : 2];
    const k = 0.55 + Math.random() * 0.45;
    col.set([c.r * k, c.g * k, c.b * k], i * 3);
    const band = Math.random() < 0.7;
    orbit[i * 4] = Math.random() * Math.PI * 2;
    orbit[i * 4 + 1] = band ? 3.7 + Math.random() * 1.5 : 2.4 + Math.random() * 4.5;
    orbit[i * 4 + 2] = band ? (Math.random() - 0.5) * 0.5 : (Math.random() - 0.5) * 4;
    orbit[i * 4 + 3] = (0.12 + Math.random() * 0.18) * (band ? 1 : 0.5);
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.05,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(pGeo, pMat);
  particles.frustumCulled = false;
  tilt.add(particles);
  const orbitTilt = new THREE.Euler(1.25, 0.2, 0.15);
  const orbitQuat = new THREE.Quaternion().setFromEuler(orbitTilt);
  const tmp = new THREE.Vector3();

  const noise = new SimplexNoise();
  const seedParticles = (t: number) => {
    for (let i = 0; i < N; i++) {
      tmp.set(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize();
      const n =
        noise.noise3d(tmp.x * 1.1 + t * 0.25, tmp.y * 1.1 + t * 0.25, tmp.z * 1.1 + t * 0.25) * 0.55;
      const r = R * (1 + n * uniforms.uAmp.value);
      start.set([tmp.x * r, tmp.y * r, tmp.z * r], i * 3);
      const speed = 3 + Math.random() * 7;
      vel.set(
        [
          tmp.x * speed + (Math.random() - 0.5) * 2,
          tmp.y * speed + (Math.random() - 0.5) * 2,
          tmp.z * speed + (Math.random() - 0.5) * 2,
        ],
        i * 3,
      );
    }
  };
  const orbitPos = (i: number, t: number, out: THREE.Vector3) => {
    const a = orbit[i * 4] + t * orbit[i * 4 + 3];
    const r = orbit[i * 4 + 1];
    out.set(Math.cos(a) * r, Math.sin(a) * r, orbit[i * 4 + 2]).applyQuaternion(orbitQuat);
    return out;
  };

  /* ---------- Shockwave + flash ---------- */
  const shock = new THREE.Mesh(
    new THREE.RingGeometry(0.992, 1, 160),
    new THREE.MeshBasicMaterial({ color: LIME, transparent: true, opacity: 0, side: THREE.DoubleSide }),
  );
  const shock2 = new THREE.Mesh(
    new THREE.RingGeometry(0.985, 1, 160),
    new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0, side: THREE.DoubleSide }),
  );
  shock2.rotation.x = 1.25;
  const flash = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xeafff2, transparent: true, opacity: 0 }),
  );
  root.add(shock, shock2, flash);

  /* ---------- Lights + ambience ---------- */
  const l1 = new THREE.PointLight(LIME, 18, 30);
  l1.position.set(7, 5, 6);
  const l2 = new THREE.PointLight(GREEN, 22, 30);
  l2.position.set(-4, -4, 5);
  const l3 = new THREE.DirectionalLight(0xffffff, 1.1);
  l3.position.set(-3, 6, 4);
  scene.add(l1, l2, l3);
  scene.add(starfield(900, [34, 20, 10], 0.03, GREEN, 0.5));

  /* ---------- Layout ---------- */
  const layout = () => {
    if (isSmall()) {
      root.position.set(0, 2.2, -2);
      root.scale.setScalar(0.72);
    } else {
      root.position.set(3.3, -0.3, 0);
      root.scale.setScalar(1);
    }
  };
  layout();
  stage.onResize(layout);

  /* ---------- Pointer ---------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  /* ---------- Timeline state machine ---------- */
  let phase: HeroPhase = "bubble";
  let phaseStart = 0;
  let burstAt = 2.6;
  let now = 0;
  let replayRequested = false;

  const setPhase = (p: HeroPhase, t: number) => {
    phase = p;
    phaseStart = t;
    container.dataset.phase = p;
    window.dispatchEvent(new CustomEvent("veltrix:phase", { detail: p }));
  };
  container.dataset.phase = "bubble";

  const ballistic = (i: number, dt: number, out: THREE.Vector3) => {
    const k = 2.4;
    const f = (1 - Math.exp(-k * dt)) / k;
    return out.set(start[i * 3] + vel[i * 3] * f, start[i * 3 + 1] + vel[i * 3 + 1] * f, start[i * 3 + 2] + vel[i * 3 + 2] * f);
  };
  const target = new THREE.Vector3();

  stage.onTick((t) => {
    now = t;
    uniforms.uTime.value = t;
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;
    tilt.rotation.y = pointer.x * 0.25;
    tilt.rotation.x = pointer.y * 0.15;
    halo1.rotation.z = t * 0.1;
    halo2.rotation.z = -t * 0.07;
    sat1.position.y = 2.6 + Math.sin(t * 0.9) * 0.2;
    sat2.position.y = -2.8 + Math.cos(t * 1.1) * 0.15;

    if (replayRequested && phase === "burst") {
      replayRequested = false;
      for (let i = 0; i < N * 3; i++) snap[i] = pos[i];
      setPhase("reform", t);
    }

    if (phase === "bubble") {
      const dt = t - phaseStart;
      const toBurst = burstAt - dt;
      // Tension builds up before the burst.
      const tension = clamp01(1 - toBurst / 1.2);
      uniforms.uAmp.value = 0.3 + tension * 0.22;
      const pulse = 1 + Math.sin(t * (2 + tension * 14)) * 0.012 * (1 + tension * 3) + tension * 0.06;
      blob.visible = true;
      blob.scale.setScalar(R * Math.min(1, 0.6 + easeOutBack(clamp01(dt / 0.9)) * 0.4) * pulse);
      blob.rotation.y = t * 0.1;
      pMat.opacity = 0;
      logo.visible = false;
      if (dt >= burstAt) {
        seedParticles(t);
        setPhase("burst", phaseStart + burstAt);
      }
    }

    if (phase === "burst") {
      const dt = t - phaseStart;
      blob.visible = false;

      // Flash, shockwaves and a bloom spike.
      const f = clamp01(dt / 0.35);
      flash.visible = f < 1;
      flash.scale.setScalar(R * (1 + f * 0.8));
      (flash.material as THREE.MeshBasicMaterial).opacity = (1 - f) * 0.85;
      const s = clamp01(dt / 1.1);
      shock.scale.setScalar(R + easeOutCubic(s) * 9);
      (shock.material as THREE.MeshBasicMaterial).opacity = (1 - s) * 0.9;
      const s2 = clamp01((dt - 0.08) / 1.4);
      shock2.scale.setScalar(R + easeOutCubic(s2) * 11);
      (shock2.material as THREE.MeshBasicMaterial).opacity = (1 - s2) * 0.6;
      bloom.strength = 0.45 + Math.max(0, 1 - dt / 0.8) * 1.4;

      // Particles: explode, slow down, then settle into an orbit around the logo.
      pMat.opacity = Math.min(1, dt * 6);
      pMat.size = 0.035 + Math.max(0, 1 - dt / 1.5) * 0.05;
      const settle = easeInOutCubic(clamp01((dt - 1.1) / 2.2));
      for (let i = 0; i < N; i++) {
        ballistic(i, dt, tmp);
        if (settle > 0) {
          orbitPos(i, t, target);
          tmp.lerp(target, settle);
        }
        pos[i * 3] = tmp.x;
        pos[i * 3 + 1] = tmp.y;
        pos[i * 3 + 2] = tmp.z;
      }
      pGeo.attributes.position.needsUpdate = true;

      // Logo reveal.
      const lt = clamp01((dt - 0.12) / 1.2);
      logo.visible = lt > 0;
      logo.scale.setScalar(LOGO_SCALE * easeOutBack(lt));
      const rest = -0.45 + Math.sin(t * 0.5) * 0.3;
      logo.rotation.y = rest - (1 - easeOutCubic(lt)) * Math.PI * 2;
      logo.position.y = 0.35 + Math.sin(t * 0.8) * 0.15;
    }

    if (phase === "reform") {
      const dt = t - phaseStart;
      const k = easeInOutCubic(clamp01(dt / 1.1));
      for (let i = 0; i < N; i++) {
        pos[i * 3] = snap[i * 3] + (start[i * 3] - snap[i * 3]) * k;
        pos[i * 3 + 1] = snap[i * 3 + 1] + (start[i * 3 + 1] - snap[i * 3 + 1]) * k;
        pos[i * 3 + 2] = snap[i * 3 + 2] + (start[i * 3 + 2] - snap[i * 3 + 2]) * k;
      }
      pGeo.attributes.position.needsUpdate = true;
      const ls = 1 - easeInOutCubic(clamp01(dt / 0.6));
      logo.scale.setScalar(LOGO_SCALE * ls);
      logo.visible = ls > 0.001;
      logo.rotation.y += 0.08;
      if (dt > 1.0) {
        pMat.opacity = Math.max(0, 1 - (dt - 1.0) / 0.25);
        burstAt = 1.8;
        setPhase("bubble", t);
      }
    }

    camera.position.x = pointer.x * 0.3;
    camera.position.y = -pointer.y * 0.2;
    camera.lookAt(0, 0, 0);
  });

  const onClick = () => {
    if (phase === "burst" && now - phaseStart > 2) replayRequested = true;
  };
  container.addEventListener("click", onClick);
  window.addEventListener("veltrix:replay", onClick);

  return {
    replay: onClick,
    dispose: () => {
      window.removeEventListener("pointermove", onMove);
      container.removeEventListener("click", onClick);
      window.removeEventListener("veltrix:replay", onClick);
      stage.dispose();
    },
  };
}
