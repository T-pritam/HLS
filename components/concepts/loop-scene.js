import {
  Color,
  ConeGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three';
import { clamp, easeInOut, kit, scrolled } from './scene-kit';

/**
 * Concept B hero: "the loop". Four arcs make a ring: study harder, same
 * method, same blind spot, same result. A dot (the student) laps it, and the
 * attempt number in the middle goes up by one every lap. Drag to spin the
 * ring. As the hero scrolls away, the blind-spot arc lifts out of the ring and
 * turns red-pen red: the loop is broken where nobody had looked.
 */

const R = 2.05;
const GAP = 0.16;
const LAP = 3.4; // seconds per attempt
const BLIND = 2;
const ARC = '#A9BED2';
const PEN = new Color('#D6453A');

export function mount(root, { onReady }) {
  const k = kit(root, { fov: 30 });
  const { scene, camera } = k;
  k.onReady = onReady;

  const labels = [0, 1, 2, 3].map((i) => root.querySelector(`[data-l="${i}"]`));
  const centre = root.querySelector('[data-l="centre"]');
  const countEl = root.querySelector('[data-count]');
  const section = root.closest('section') ?? root;

  scene.add(new HemisphereLight('#ffffff', '#1b3247', 1.4));
  const sun = new DirectionalLight('#ffffff', 2.4);
  sun.position.set(3, 5, 7);
  scene.add(sun);

  const yawGroup = new Group();
  const ring = new Group();
  yawGroup.add(ring);
  scene.add(yawGroup);

  // Arc i runs counter-clockwise from the top: 0 top-left ... 3 top-right.
  const arcLen = Math.PI / 2 - GAP;
  const start = (i) => Math.PI / 2 + (i * Math.PI) / 2 + GAP / 2;
  const mid = (i) => start(i) + arcLen / 2;
  const arcs = [0, 1, 2, 3].map((i) => {
    const g = new Group();
    const mat = new MeshStandardMaterial({ color: ARC, roughness: 0.35, metalness: 0.1 });
    const tube = new Mesh(new TorusGeometry(R, 0.075, 14, 72, arcLen), mat);
    tube.rotation.z = start(i);
    const tip = new Mesh(new ConeGeometry(0.14, 0.32, 20), mat);
    const a = start(i) + arcLen;
    tip.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
    tip.rotation.z = a; // cone points +y; at angle a the counter-clockwise tangent is a + 90deg
    g.add(tube, tip);
    ring.add(g);
    return { g, mat };
  });

  const runner = new Mesh(new SphereGeometry(0.18, 32, 16), new MeshStandardMaterial({ color: '#ffffff', roughness: 0.25, emissive: '#ffffff', emissiveIntensity: 0.25 }));
  ring.add(runner);
  const TRAIL = 14;
  const trail = new InstancedMesh(new SphereGeometry(1, 16, 8), new MeshStandardMaterial({ color: '#7FA7CF', roughness: 0.4 }), TRAIL);
  ring.add(trail);
  const dummy = new Object3D();

  // Drag to spin (horizontal only, so vertical swipes still scroll the page).
  let spin = 0;
  let vel = 0;
  let drag = null;
  const down = (e) => {
    if (e.target.closest('a,button')) return;
    drag = { x: e.clientX, id: e.pointerId };
    root.classList.add('is-dragging');
  };
  const move = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    drag.x = e.clientX;
    vel = (dx / Math.max(1, k.size.w)) * 9;
    spin += vel;
  };
  const up = () => {
    drag = null;
    root.classList.remove('is-dragging');
  };
  root.addEventListener('pointerdown', down);
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);

  const v = new Vector3();
  const placeOnRing = (el, x, y, z) => {
    if (!el) return;
    v.set(x, y, z);
    ring.localToWorld(v);
    k.place(el, v.x, v.y, v.z);
  };

  const fit = () => {
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    // Phones: the labels must fit inside the screen; wider stages can crop closer.
    const halfW = k.size.w < 600 ? 4.2 : 3.1;
    return Math.max(halfW / (tan * camera.aspect), 2.0 / tan);
  };

  let phase = 0;
  let attempt = 0;
  k.tick = (dt, time) => {
    const p = scrolled(section);
    const broken = easeInOut(clamp((p - 0.08) / 0.5));
    root.classList.toggle('is-broken', broken > 0.6);

    camera.position.set(0, 0, fit());
    camera.lookAt(0, 0, 0);

    if (!drag) {
      vel *= Math.pow(0.04, dt);
      spin += vel;
      spin += (0 - spin) * Math.min(1, dt * 0.8) * (Math.abs(vel) < 0.002 ? 1 : 0);
    }
    yawGroup.rotation.y = spin + k.pointer.sx * 0.25 + Math.sin(time * 0.35) * 0.08;
    ring.rotation.x = -(0.82 - broken * 0.25) + k.pointer.sy * 0.1;

    // The blind spot lifts out of the loop and turns red.
    const b = arcs[BLIND];
    const m = mid(BLIND);
    b.g.position.set(Math.cos(m) * broken * 0.55, Math.sin(m) * broken * 0.55, broken * 0.9);
    b.g.rotation.set(broken * 0.35, -broken * 0.25, 0);
    b.mat.color.set(ARC).lerp(PEN, broken);

    // The student laps the loop; every lap is another attempt.
    phase += ((2 * Math.PI) / LAP) * (1 - broken * 0.55) * dt;
    const n = Math.floor(phase / (2 * Math.PI)) + 1;
    if (n !== attempt && countEl) {
      attempt = n;
      countEl.textContent = String(n);
    }
    const th = Math.PI / 2 + phase;
    runner.position.set(Math.cos(th) * R, Math.sin(th) * R, 0);
    for (let j = 0; j < TRAIL; j++) {
      const a = th - (j + 1) * 0.075;
      dummy.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
      dummy.scale.setScalar(0.13 * (1 - j / TRAIL));
      dummy.updateMatrix();
      trail.setMatrixAt(j, dummy.matrix);
    }
    trail.instanceMatrix.needsUpdate = true;

    labels.forEach((el, i) => {
      const a = mid(i);
      // The blind-spot label rises with its arc but doesn't move outward, so it stays on narrow screens.
      const lift = i === BLIND ? broken : 0;
      const out = R + (k.size.w < 600 ? 0.38 : 0.5);
      placeOnRing(el, Math.cos(a) * out, Math.sin(a) * out, lift * 0.9);
    });
    placeOnRing(centre, 0, 0, 0);
  };

  k.start();

  return {
    destroy() {
      root.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      root.classList.remove('is-broken', 'is-dragging');
      k.destroy();
    },
  };
}
