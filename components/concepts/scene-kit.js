import { PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three';

/**
 * What both hero scenes share: a canvas sized to its root, a render loop that
 * only runs while the hero is on screen and the tab is visible, the pointer
 * (-1..1) for parallax, and screen positions for the HTML labels.
 */
export function kit(root, { fov = 34, shadows = false } = {}) {
  const coarse = matchMedia('(pointer: coarse)').matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  // Phones in in-app browsers are the main audience: keep the pixel count down.
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2));
  renderer.shadowMap.enabled = shadows;
  const canvas = renderer.domElement;
  canvas.className = 'cx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  root.prepend(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(fov, 1, 0.1, 100);
  const size = { w: 1, h: 1 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };

  const resize = () => {
    size.w = root.clientWidth || 1;
    size.h = root.clientHeight || 1;
    renderer.setSize(size.w, size.h, false);
    camera.aspect = size.w / size.h;
    camera.updateProjectionMatrix();
    api.onResize?.();
  };

  const onMove = (e) => {
    const r = root.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  };
  const onLeave = () => {
    pointer.x = 0;
    pointer.y = 0;
  };

  const v = new Vector3();
  /** World point -> px inside the root. */
  const toScreen = (x, y, z) => {
    v.set(x, y, z).project(camera);
    return [((v.x + 1) / 2) * size.w, ((1 - v.y) / 2) * size.h];
  };
  /** Moves an HTML label to a world point; data-fit labels are kept inside the root. */
  const place = (el, x, y, z) => {
    if (!el) return;
    let [px, py] = toScreen(x, y, z);
    if ('fit' in el.dataset) {
      const w = el.firstElementChild?.offsetWidth ?? 0;
      const m = 16; // room for the red-pen circle round a label
      px = el.dataset.side === 'l' ? Math.min(Math.max(px, w + m), size.w - m) : Math.max(Math.min(px, size.w - w - m), m);
    }
    el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
  };

  let frame = 0;
  let last = 0;
  let onScreen = true;
  let first = true;
  const api = {
    renderer,
    scene,
    camera,
    size,
    pointer,
    coarse,
    toScreen,
    place,
    time: 0,
    onResize: null,
    tick: null,
    onReady: null,
  };

  const loop = (now) => {
    frame = 0;
    const dt = Math.min((now - (last || now)) / 1000, 1 / 20);
    last = now;
    api.time += dt;
    pointer.sx += (pointer.x - pointer.sx) * Math.min(1, dt * 4);
    pointer.sy += (pointer.y - pointer.sy) * Math.min(1, dt * 4);
    api.tick?.(dt, api.time);
    renderer.render(scene, camera);
    if (first) {
      first = false;
      api.onReady?.();
    }
    run();
  };
  const run = () => {
    if (!frame && onScreen && !document.hidden) frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  };

  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    if (onScreen) run();
    else stop();
  });
  const ro = new ResizeObserver(resize);
  const onVis = () => (document.hidden ? stop() : run());

  api.start = () => {
    resize();
    io.observe(root);
    ro.observe(root);
    document.addEventListener('visibilitychange', onVis);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    // Draw the first frame now, on screen or not, so the fallback never
    // shows; the loop itself only runs while the hero is visible.
    api.tick?.(0, 0);
    renderer.render(scene, camera);
    first = false;
    api.onReady?.();
    run();
  };

  api.destroy = () => {
    stop();
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    scene.traverse((o) => {
      o.geometry?.dispose();
      const m = o.material;
      (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => {
        x.map?.dispose();
        x.dispose();
      });
    });
    renderer.dispose();
    canvas.remove();
  };

  return api;
}

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t) => 1 - (1 - t) ** 3;

/** How far the root's section has scrolled past the top of the screen (0..1). */
export function scrolled(el) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height));
}
