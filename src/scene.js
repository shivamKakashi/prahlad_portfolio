import * as THREE from 'three';

// A low-poly valley of hexagonal columns with floating gems and laptops.
// The camera follows the pointer and glides forward as the page scrolls.
// Colours blend smoothly when the theme changes.
// view 'valley' looks down from above (layout 1); 'canyon' stands low between the columns (layout 2).
export function mountScene(canvas, initial, view = 'valley') {
  const canyon = view === 'canyon';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.innerWidth < 760;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const sky = new SkyTexture();
  scene.background = sky.texture;
  const fog = canyon ? new THREE.Fog(0xffffff, 6, 70) : new THREE.Fog(0xffffff, 20, 85);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(canyon ? (small ? 68 : 56) : small ? 60 : 46, 1, 0.1, 200);
  const lookTarget = canyon ? new THREE.Vector3(0, 9, -40) : new THREE.Vector3(0, 4, -40);

  scene.add(new THREE.HemisphereLight(0xf6f8ee, 0x555555, 1.6));
  const sun = new THREE.DirectionalLight(0xfff8e8, 2.2);
  sun.position.set(-12, 20, 10);
  scene.add(sun);

  const rand = mulberry32(11);

  // ---------- Hex columns (two instanced meshes = two draw calls) ----------
  const R = 1;
  const dx = Math.sqrt(3) * R;
  const dz = 1.5 * R;
  const xs = small ? 20 : 34;
  const rows = small ? 46 : 56;
  const cells = [];
  for (let row = 0; row < rows; row++) {
    const z = 12 - row * dz;
    for (let col = -xs; col <= xs; col++) {
      const x = col * dx + (row % 2 ? dx / 2 : 0);
      const center = Math.sin(z * 0.06) * 4; // the valley winds gently
      const d = Math.abs(x - center);
      if (d < 3.2 || Math.abs(x) > 60) continue;
      const side = smoothstep(3.2, 20, d);
      const n = noise2(x * 0.18, z * 0.18);
      let h = 0.25 + side * (1.8 + 6.5 * n) + rand() * 0.8 * side;
      h = Math.max(0.2, Math.round(h * 2) / 2);
      const t = Math.min(1, h / 8);
      const shade = Math.min(4, Math.floor((1 - t) * 5 * 0.85 + rand() * 1.4));
      // Each column rises from the ground once, staggered by distance from the valley.
      cells.push({ x, z, h, shade, capMix: rand(), delay: d * 0.035 + rand() * 0.25 - z * 0.012 });
    }
  }

  const bodyGeo = new THREE.CylinderGeometry(R * 0.97, R * 0.97, 1, 6);
  bodyGeo.translate(0, 0.5, 0);
  const capGeo = new THREE.CylinderGeometry(R * 0.97, R * 0.97, 0.14, 6);
  const bodies = new THREE.InstancedMesh(bodyGeo, new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.9 }), cells.length);
  const caps = new THREE.InstancedMesh(capGeo, new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.8 }), cells.length);
  const m = new THREE.Matrix4();
  const placeColumns = (grow) => {
    cells.forEach((cell, i) => {
      const g = grow(cell);
      const h = Math.max(0.01, cell.h * g);
      m.makeScale(1, h, 1).setPosition(cell.x, -0.2, cell.z);
      bodies.setMatrixAt(i, m);
      m.makeTranslation(cell.x, h - 0.2 + 0.07, cell.z);
      caps.setMatrixAt(i, m);
    });
    bodies.instanceMatrix.needsUpdate = true;
    caps.instanceMatrix.needsUpdate = true;
  };
  scene.add(bodies, caps);

  const floorMat = new THREE.MeshStandardMaterial({ roughness: 1 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.15;
  scene.add(floor);

  const hillMat = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 1 });
  for (let i = 0; i < 9; i++) {
    const hill = new THREE.Mesh(new THREE.ConeGeometry(10 + rand() * 12, 6 + rand() * 8, 5), hillMat);
    hill.position.set(-50 + i * 13 + rand() * 6, 0, -95 - rand() * 10);
    hill.rotation.y = rand() * Math.PI;
    scene.add(hill);
  }

  // ---------- Floating objects ----------
  const floaters = [];
  const addFloater = (obj, x, y, z) => {
    obj.position.set(x, y, z);
    scene.add(obj);
    floaters.push({ obj, baseY: y, speed: 0.4 + rand() * 0.5, spin: (rand() - 0.5) * 0.5, phase: rand() * 6 });
  };

  const gemMats = [];
  const gemSpots = small
    ? [[-6, 12, -8], [6, 13, -10], [-7, 4, -16], [7, 5, -20]]
    : [[-14, 12, -6], [-9, 4.5, -10], [13, 13, -9], [11, 4, -8], [-20, 9, -22], [21, 11, -24], [-26, 13, -34], [27, 7, -32]];
  gemSpots.forEach(([x, y, z], i) => {
    const geo = i % 3 === 0 ? new THREE.OctahedronGeometry(0.9, 0) : new THREE.IcosahedronGeometry(0.8, 0);
    const mat = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.5 });
    gemMats.push(mat);
    const gem = new THREE.Mesh(geo, mat);
    gem.scale.setScalar(0.8 + rand() * 0.9);
    addFloater(gem, x, y, z);
  });

  const laptopMats = [];
  const laptopSpots = small ? [] : [[-13.5, 9.5, -3, 0.6], [14, 8, -2, -0.7]];
  laptopSpots.forEach(([x, y, z, ry], i) => {
    const { group, mats } = laptop();
    laptopMats.push(mats);
    group.rotation.set(0.35, ry, i === 0 ? 0.2 : -0.25);
    addFloater(group, x, y, z);
  });

  const specks = new THREE.BufferGeometry();
  const pts = [];
  for (let i = 0; i < 160; i++) pts.push((rand() - 0.5) * 50, 1 + rand() * 16, 8 - rand() * 60);
  specks.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const speckMat = new THREE.PointsMaterial({ size: 0.12 });
  const speckPoints = new THREE.Points(specks, speckMat);
  scene.add(speckPoints);

  // ---------- Colours ----------
  // A palette is flattened to a list of colours so two palettes can be blended.
  const flatten = (p) => [
    ...p.sky.map((s) => new THREE.Color(s)),
    new THREE.Color(p.fog),
    ...p.columns.map((c) => new THREE.Color(c)),
    ...p.caps.map((c) => new THREE.Color(c)),
    new THREE.Color(p.floor),
    new THREE.Color(p.hills),
    ...p.gems.map((c) => new THREE.Color(c)),
    ...p.laptops.flatMap(([b, s]) => [new THREE.Color(b), new THREE.Color(s)]),
    new THREE.Color(p.specks),
  ];
  const nGems = initial.gems.length;
  const nLaps = initial.laptops.length;
  const tmp = new THREE.Color();

  const apply = (cols) => {
    let k = 0;
    const next = () => cols[k++];
    sky.paint(next(), next(), next());
    fog.color.copy(next());
    const columns = [next(), next(), next(), next(), next()];
    const capA = next();
    const capB = next();
    cells.forEach((cell, i) => {
      bodies.setColorAt(i, columns[cell.shade]);
      caps.setColorAt(i, tmp.copy(capA).lerp(capB, cell.capMix));
    });
    bodies.instanceColor.needsUpdate = true;
    caps.instanceColor.needsUpdate = true;
    floorMat.color.copy(next());
    hillMat.color.copy(next());
    const gems = Array.from({ length: nGems }, next);
    gemMats.forEach((mat, i) => mat.color.copy(gems[i % nGems]));
    const laps = Array.from({ length: nLaps }, () => [next(), next()]);
    laptopMats.forEach((mats, i) => {
      const [body, screen] = laps[i % nLaps];
      mats.body.color.copy(body);
      mats.lines.color.copy(body);
      mats.screen.color.copy(screen);
      mats.screen.emissive.copy(screen);
    });
    speckMat.color.copy(next());
  };

  let current = flatten(initial);
  let from = current;
  let to = current;
  let blend = 1;
  apply(current);

  // ---------- Loop ----------
  let mouseX = 0;
  let mouseY = 0;
  const onMove = (e) => {
    mouseX = e.clientX / window.innerWidth - 0.5;
    mouseY = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  let camX = 0;
  let camY = 0;
  let grown = reduceMotion;
  placeColumns(() => (grown ? 1 : 0));
  const clock = new THREE.Clock();
  let lastT = 0;

  const render = () => {
    const t = clock.getElapsedTime();
    const dt = Math.min(0.1, t - lastT);
    lastT = t;

    // Intro: columns rise out of the ground in a wave (about 2 s, runs once).
    if (!grown) {
      let done = true;
      placeColumns((c) => {
        const p = Math.min(1, Math.max(0, (t - 0.15 - c.delay) / 0.9));
        if (p < 1) done = false;
        return 1 - Math.pow(1 - p, 3);
      });
      grown = done;
    }

    if (blend < 1) {
      // Blend palettes over about 0.7 s, whatever the frame rate.
      blend = Math.min(1, blend + dt / 0.7);
      const e = blend * blend * (3 - 2 * blend);
      current = from.map((c, i) => c.clone().lerp(to[i], e));
      apply(current);
    }

    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    camX += (mouseX * 3 - camX) * 0.04;
    camY += (-mouseY * 1.5 - camY) * 0.04;
    // Starts high and drops in during the intro, then glides forward on scroll.
    const intro = reduceMotion ? 0 : Math.max(0, 1 - t / 2.2);
    const ease = intro * intro;
    if (canyon) camera.position.set(camX * 0.8, 2.2 + camY * 0.6 + scroll * 1.5 + ease * 3, 14 - scroll * 10 + ease * 8);
    else camera.position.set(camX, 6.5 + camY + scroll * 2 + ease * 7, 24 - scroll * 16 + ease * 8);
    camera.lookAt(lookTarget);

    for (const f of floaters) {
      f.obj.position.y = f.baseY + Math.sin(t * f.speed + f.phase) * 0.6;
      f.obj.rotation.y += f.spin * 0.01;
      f.obj.rotation.x += f.spin * 0.004;
    }
    speckPoints.position.y = Math.sin(t * 0.2) * 0.5;
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduceMotion) render();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  // Stop rendering while the hero is scrolled out of view.
  let visible = true;
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(canvas);

  if (reduceMotion) {
    clock.stop();
    render();
  } else {
    renderer.setAnimationLoop(() => visible && render());
  }

  return {
    setPalette(p) {
      to = flatten(p);
      if (reduceMotion || !visible) {
        // Nobody is watching the blend, so switch at once.
        current = to;
        blend = 1;
        apply(current);
        if (reduceMotion) render();
      } else {
        from = current;
        blend = 0;
      }
    },
    dispose() {
      renderer.setAnimationLoop(null);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (Array.isArray(o.material)) o.material.forEach((x) => x.dispose());
        else o.material?.dispose();
      });
      sky.texture.dispose();
      renderer.dispose();
    },
  };
}

function laptop() {
  const g = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.6 });
  const screen = new THREE.MeshStandardMaterial({ emissiveIntensity: 0.25 });
  const lines = new THREE.MeshBasicMaterial();
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 2.2), body);
  const lid = new THREE.Group();
  const lidShell = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.1, 0.12), body);
  lidShell.position.y = 1.05;
  const display = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 1.75), screen);
  display.position.set(0, 1.05, 0.065);
  lid.add(lidShell, display);
  // Code lines on the screen
  [1.1, 0.7, 1.5, 0.9, 1.3].forEach((w, i) => {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.1), lines);
    line.position.set(-1.2 + w / 2 + (i % 2) * 0.25, 1.6 - i * 0.27, 0.07);
    lid.add(line);
  });
  lid.position.z = -1.05;
  lid.rotation.x = -0.3;
  g.add(base, lid);
  return { group: g, mats: { body, screen, lines } };
}

class SkyTexture {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 2;
    this.canvas.height = 256;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
  }
  paint(top, mid, horizon) {
    const ctx = this.canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, `#${top.getHexString()}`);
    grad.addColorStop(0.55, `#${mid.getHexString()}`);
    grad.addColorStop(1, `#${horizon.getHexString()}`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 2, 256);
    this.texture.needsUpdate = true;
  }
}

function smoothstep(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function noise2(x, y) {
  return (Math.sin(x * 1.7 + Math.cos(y * 1.3)) * Math.cos(y * 0.9 - x * 0.4) + 1) / 2;
}

function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
