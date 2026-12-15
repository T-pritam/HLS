import {
  CanvasTexture,
  Color,
  DirectionalLight,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  Raycaster,
  ShadowMaterial,
  SRGBColorSpace,
  Vector2,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { clamp, easeInOut, easeOut, kit, scrolled } from './scene-kit';

/**
 * Concept A hero: "where your marks went". 100 mark tiles hang over an
 * answer sheet in a 10 x 10 grid. They drop: 46 land on the sheet (the score
 * counts up as they land) and 54 fall off it into four piles: the concept,
 * the recall, the presentation, the clock. The presentation pile is the
 * biggest, and the HTML label over it gets the red-pen circle.
 *
 * Pointer: the camera leans with it, and a pile lifts when hovered or tapped.
 * Scroll: the camera tilts as the hero leaves.
 */

const BLUE = new Color('#1273C2');
const LOST = new Color('#A9B8C6');
const PILES = [12, 12, 18, 12]; // 54 lost marks; the presentation pile is the big one
const PAPER = { x: -1.45, z: 0, w: 3.4, d: 4.6 };
const PILE_X = 1.05;
const PILE_Z = [-1.7, -0.57, 0.57, 1.7];
const TILE = 0.32;
const N = 100;
const KEPT = 46;

// Same "random" layout on every load.
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function paperTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 692;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = '#DCE7F2';
  g.lineWidth = 2;
  for (let y = 150; y < c.height - 20; y += 30) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(c.width, y);
    g.stroke();
  }
  g.strokeStyle = '#F0B9B4';
  g.beginPath();
  g.moveTo(64, 0);
  g.lineTo(64, c.height);
  g.stroke();
  // Handwriting: grey wavy strokes on the rules.
  const r = rng(7);
  g.strokeStyle = 'rgba(75, 88, 102, 0.42)';
  g.lineWidth = 2.4;
  g.lineCap = 'round';
  for (let y = 144; y < c.height - 30; y += 30) {
    let x = 80 + r() * 20;
    const end = 200 + r() * 290;
    g.beginPath();
    g.moveTo(x, y);
    while (x < end) {
      const step = 6 + r() * 8;
      g.quadraticCurveTo(x + step / 2, y - 6 - r() * 6, x + step, y - r() * 2);
      x += step + (r() < 0.12 ? 14 : 0);
      g.moveTo(x, y - r() * 2);
    }
    g.stroke();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

export function mount(root, { onReady }) {
  const k = kit(root, { fov: 32, shadows: true });
  const { scene, camera, renderer } = k;
  k.onReady = onReady;
  renderer.shadowMap.autoUpdate = true;

  const scoreEl = root.querySelector('[data-score]');
  const scoreBox = root.querySelector('[data-l="score"]');
  const labels = PILES.map((_, i) => root.querySelector(`[data-l="${i}"]`));
  const replay = root.querySelector('[data-replay]');
  const section = root.closest('section') ?? root;

  scene.add(new HemisphereLight('#ffffff', '#b8c4cf', 1.7));
  const sun = new DirectionalLight('#ffffff', 2.1);
  sun.position.set(-3, 9, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(k.coarse ? 512 : 1024, k.coarse ? 512 : 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 25 });
  sun.shadow.bias = -0.0008;
  sun.shadow.radius = 4;
  scene.add(sun);

  const ground = new Mesh(new PlaneGeometry(30, 30), new ShadowMaterial({ opacity: 0.13 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const paper = new Mesh(new PlaneGeometry(PAPER.w, PAPER.d), new MeshStandardMaterial({ map: paperTexture(), roughness: 0.95 }));
  paper.rotation.x = -Math.PI / 2;
  paper.position.set(PAPER.x, 0.004, PAPER.z);
  paper.receiveShadow = true;
  scene.add(paper);

  const tiles = new InstancedMesh(new RoundedBoxGeometry(TILE, 0.09, TILE, 2, 0.03), new MeshStandardMaterial({ roughness: 0.42 }), N);
  tiles.castShadow = true;
  tiles.receiveShadow = true;
  scene.add(tiles);

  // Who goes where. kept[i]: lands on the sheet; pile[i]: which pile it falls into.
  const r = rng(46);
  const ids = Array.from({ length: N }, (_, i) => i).sort(() => r() - 0.5);
  const kept = new Set(ids.slice(0, KEPT));
  const tiles3 = [];
  let keptSlot = 0;
  const pileFill = PILES.map(() => 0);
  let pileCursor = 0;
  for (let i = 0; i < N; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const from = { x: 0.15 + (col - 4.5) * 0.42, y: 2.5, z: (row - 4.5) * 0.42 - 0.3 };
    let to;
    let pile = -1;
    if (kept.has(i)) {
      const c = keptSlot % 7;
      const rr = Math.floor(keptSlot / 7);
      keptSlot++;
      to = { x: PAPER.x + (c - 3) * 0.42, y: 0.05, z: -1.2 + rr * 0.42, ry: 0 };
    } else {
      while (pileFill[pileCursor % 4] >= PILES[pileCursor % 4]) pileCursor++;
      pile = pileCursor % 4;
      pileCursor++;
      const n = pileFill[pile]++;
      const layer = Math.floor(n / 4);
      const q = n % 4;
      to = {
        x: PILE_X + (q % 2 ? 0.17 : -0.17) + (r() - 0.5) * 0.04,
        y: 0.05 + layer * 0.1,
        z: PILE_Z[pile] + (q > 1 ? 0.17 : -0.17) + (r() - 0.5) * 0.04,
        ry: (r() - 0.5) * 0.3,
      };
    }
    tiles3.push({ from, to, pile, kept: kept.has(i), wave: (col + row) * 0.035, order: 0, spin: r() < 0.5 ? 1 : 2, landed: false });
  }
  // Drop order: random, but each pile still builds bottom-up.
  ids.forEach((id, n) => (tiles3[id].order = n));
  PILES.forEach((_, p) => {
    const mine = tiles3.filter((t) => t.pile === p);
    const slots = mine.map((t) => t.order).sort((a, b) => a - b);
    mine.sort((a, b) => a.to.y - b.to.y).forEach((t, n) => (t.order = slots[n]));
  });

  const HOLD = 1.25;
  const GAP = 0.02;
  const FLY = 0.75;
  const END = HOLD + N * GAP + FLY;

  const dummy = new Object3D();
  const col = new Color();
  const lift = PILES.map(() => 0);
  let hover = -1;
  let t0 = 0;
  let score = -1;
  let settled = false;

  const restart = () => {
    t0 = k.time;
    score = -1;
    settled = false;
    root.classList.remove('is-settled');
    tiles3.forEach((t) => (t.landed = false));
  };
  replay?.addEventListener('click', restart);

  // Hover or tap a pile (on the canvas or on its label).
  const ray = new Raycaster();
  const ndc = new Vector2();
  const pick = () => {
    if (!settled) return;
    ndc.set(k.pointer.x, -k.pointer.y);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(tiles, false)[0];
    hover = hit ? tiles3[hit.instanceId].pile : -1;
    root.classList.toggle('is-pointing', hover >= 0);
  };
  root.addEventListener('pointermove', pick);
  root.addEventListener('pointerdown', pick);
  const labelOn = labels.map((el, i) => {
    const on = () => (hover = i);
    const off = () => (hover = -1);
    el?.addEventListener('pointerenter', on);
    el?.addEventListener('pointerleave', off);
    return [el, on, off];
  });

  // Keep the layout in frame at any aspect: wide enough for the labels, tall
  // enough for the grid in the air; once the marks have landed, push in.
  const fit = (landed) => {
    const halfW = 3.5 - landed * (k.size.w >= 600 ? 0.25 : 0); // narrow stages: labels need the room
    const halfH = 2.75 - landed * 0.7;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    return Math.max(halfW / (tan * camera.aspect), halfH / tan) * 1.02;
  };

  k.tick = (dt, time) => {
    const t = time - t0;
    const p = scrolled(section);

    // Camera: leans with the pointer, tilts down as the hero scrolls away.
    const dist = fit(easeInOut(clamp((t - END + 0.6) / 1.4)));
    const elev = ((60 - p * 18 + k.pointer.sy * 4) * Math.PI) / 180;
    const yaw = k.pointer.sx * 0.2;
    const cx = k.size.w >= 600 ? 0.15 : 0.4; // narrow: nudge the sheet left so the labels fit
    camera.position.set(cx + Math.sin(yaw) * Math.cos(elev) * dist, Math.sin(elev) * dist, Math.cos(yaw) * Math.cos(elev) * dist);
    camera.lookAt(cx, 0.15, 0.1);

    let s = 0;
    for (let i = 0; i < N; i++) {
      const T = tiles3[i];
      const appear = easeOut(clamp((t - T.wave) / 0.5));
      const e = easeInOut(clamp((t - HOLD - T.order * GAP) / FLY));
      if (e >= 1 && !T.landed) T.landed = true;
      if (T.landed && T.kept) s++;
      const up = T.pile >= 0 ? lift[T.pile] * e : 0;
      dummy.position.set(
        T.from.x + (T.to.x - T.from.x) * e,
        T.from.y + (T.to.y - T.from.y) * e + Math.sin(Math.PI * e) * 0.7 + up,
        T.from.z + (T.to.z - T.from.z) * e,
      );
      dummy.rotation.set((1 - e) * Math.PI * T.spin, T.to.ry * e, 0);
      dummy.scale.setScalar(Math.max(appear, 0.001));
      dummy.updateMatrix();
      tiles.setMatrixAt(i, dummy.matrix);
      col.copy(BLUE);
      if (!T.kept) col.lerp(LOST, clamp(e * 1.4));
      tiles.setColorAt(i, col);
    }
    tiles.instanceMatrix.needsUpdate = true;
    tiles.instanceColor.needsUpdate = true;

    for (let i = 0; i < PILES.length; i++) lift[i] += ((hover === i ? 0.16 : 0) - lift[i]) * Math.min(1, dt * 10);

    if (s !== score && scoreEl) {
      score = s;
      scoreEl.textContent = String(s);
    }
    if (!settled && t > END) {
      settled = true;
      root.classList.add('is-settled');
    }
    labels.forEach((el, i) => {
      k.place(el, PILE_X + 0.42, 0.1 + lift[i], PILE_Z[i]);
      el?.classList.toggle('is-hot', hover === i);
    });
    k.place(scoreBox, PAPER.x - PAPER.w / 2 + 0.25, 0, PAPER.z - PAPER.d / 2 + 0.2);
  };

  k.start();
  restart();

  return {
    destroy() {
      replay?.removeEventListener('click', restart);
      root.removeEventListener('pointermove', pick);
      root.removeEventListener('pointerdown', pick);
      labelOn.forEach(([el, on, off]) => {
        el?.removeEventListener('pointerenter', on);
        el?.removeEventListener('pointerleave', off);
      });
      root.classList.remove('is-settled', 'is-pointing');
      k.destroy();
    },
  };
}
