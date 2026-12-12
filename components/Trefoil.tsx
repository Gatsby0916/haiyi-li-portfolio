import { useEffect, useRef } from 'react';

const tau = Math.PI * 2;
const { sin, cos } = Math;

// Follow the tangent of a trefoil. Two perpendicular axes sweep a fine
// twisted lattice around the curve. Keep geometry fixed while orbiting.
function trefoil() {
  const rings = 620, strands = 86;
  const samples = new Float32Array(rings * strands * 8);
  let k = 0, seed = 147;
  const random = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  for (let i = 0; i < rings; i++) {
    const a = i * tau / rings;
    const x = sin(a) + 2 * sin(2 * a), y = cos(a) - 2 * cos(2 * a), z = -1.13 * sin(3 * a);
    const dx = cos(a) + 4 * cos(2 * a), dy = -sin(a) + 4 * sin(2 * a), dz = -3.39 * cos(3 * a);
    const h = Math.hypot(dx, dy), len = Math.hypot(h, dz);
    const ox = dy / h, oy = -dx / h;
    for (let j = 0; j < strands; j++) {
      const u = j * tau / strands + 2 * a;
      const nx = ox * cos(u) - oy * dz / len * sin(u);
      const ny = oy * cos(u) + ox * dz / len * sin(u);
      const nz = -h / len * sin(u);
      const dust = random() < .07;
      const radius = .628 + .037 * sin(5 * u + 3 * a) + (dust ? random() ** 3 * .59 : 0);
      samples[k++] = x + nx * radius;
      samples[k++] = y + ny * radius;
      samples[k++] = z + nz * radius;
      samples[k++] = nx;
      samples[k++] = ny;
      samples[k++] = nz;
      samples[k++] = (dust ? .44 : (j % 5 === 0 ? 1.30 : .75)) * (.72 + random() * .56);
      samples[k++] = .5 + .5 * sin(2 * a + .65 * cos(u) + .4);
    }
  }
  return samples;
}

type Light = { x: number; y: number };

// Sub-pixel splats accumulate in an additive buffer. No WebGL context or
// downloaded model is required, even for the first still frame.
function paint(ctx: CanvasRenderingContext2D, frame: ImageData, points: Float32Array, yaw: number, pitch: number, light?: Light) {
  const { data, width: side } = frame;
  const cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);
  const cr = cos(.34), sr = sin(.34);
  const scale = side * .123;
  const exposure = Math.max(1, side / 468);
  data.fill(0);
  for (let i = 0; i < points.length; i += 8) {
    const x = points[i] * cy + points[i + 2] * sy;
    const d = points[i + 2] * cy - points[i] * sy;
    const y = points[i + 1] * cp - d * sp;
    const z = d * cp + points[i + 1] * sp;
    const normal = (points[i + 5] * cy - points[i + 3] * sy) * cp + points[i + 4] * sp;
    const p = scale * 14 / (14 - z);
    const u = side * .5 + (x * cr - y * sr) * p;
    const v = side * .48 - (x * sr + y * cr) * p;
    if (u < 0 || u >= side - 1 || v < 0 || v >= side - 1) continue;
    const left = u | 0, top = v | 0, fx = u - left, fy = v - top;
    const highlight = light ? Math.max(0, 1 - ((u - light.x) ** 2 + (v - light.y) ** 2) / (.043 * side * side)) : 0;
    const intensity = (1 + highlight * highlight * .86) * exposure * points[i + 6] * Math.max(.16, 1 + z * .30) * (normal < 0 ? .17 : .82 + normal * .36);
    const ink = Math.min(1, Math.max(0, points[i + 7] * 1.65 - .24 + .22 * normal));
    const r = (223 + 23 * ink) * intensity, g = (36 + 202 * ink) * intensity, b = (72 + 156 * ink) * intensity;
    const base = (left + top * side) * 4;
    for (let j = 0; j < 4; j++) {
      const weight = (j & 1 ? fx : 1 - fx) * (j & 2 ? fy : 1 - fy);
      const idx = base + ((j & 1) + (j >> 1) * side) * 4;
      data[idx] += weight * r;
      data[idx + 1] += weight * g;
      data[idx + 2] += weight * b;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(frame, 0, 0);
}

export default function Trefoil({ isZh }: {isZh: boolean}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const cloud = trefoil();
    let frame: ImageData;
    let visible = false, request = 0, last = 0, t = 0;
    let yaw = -.24, pitch = .25, dx = 0, dy = 0;
    let drag: { id: number; x: number; y: number } | null = null;
    let playing = !media.matches;
    let light: Light | undefined;
    const setPlaying = (value: boolean) => {
      playing = value;
      canvas.setAttribute('aria-pressed', String(playing));
      schedule();
    };
    const render = (now: number) => {
      request = 0;
      if (!visible || document.hidden || !frame) return;
      if (playing && !drag && now - last < 32) { schedule(); return; }
      const dt = Math.min(60, now - last) * .001;
      last = now;
      if (playing && !drag) t += dt;
      paint(ctx, frame, cloud, yaw + dx + .36 * sin(t * .29), pitch + dy + .32 * sin(t * .41), light);
      if (playing && !drag) schedule();
    };
    function schedule() {
      if (!request) request = requestAnimationFrame(render);
    }
    const resize = new ResizeObserver(() => {
      if (!canvas.clientWidth) return;
      const size = Math.max(430, Math.min(820, Math.round(canvas.clientWidth * 1.55)));
      if (frame?.width === size) return;
      canvas.width = canvas.height = size;
      frame = ctx.createImageData(size, size);
      schedule();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    const motionChange = () => setPlaying(!media.matches);
    motionChange();
    const keyboard = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        if (!e.repeat) setPlaying(!playing);
      } else if (e.key === 'ArrowLeft') yaw -= .14;
      else if (e.key === 'ArrowRight') yaw += .14;
      else if (e.key === 'ArrowUp') pitch -= .14;
      else if (e.key === 'ArrowDown') pitch += .14;
      else return;
      e.preventDefault();
      schedule();
    };
    const leave = () => { light = undefined; schedule(); };
    const start = (e: PointerEvent) => {
      if (drag || e.button !== 0) return;
      light = undefined;
      canvas.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    };
    const move = (e: PointerEvent) => {
      if (!drag && e.pointerType === 'mouse' && playing) {
        const ratio = canvas.width / canvas.clientWidth;
        light = { x: e.offsetX * ratio, y: e.offsetY * ratio };
        schedule();
      }
      if (!drag || e.pointerId !== drag.id) return;
      dx = (e.clientX - drag.x) * 5 / canvas.clientWidth;
      dy = (e.clientY - drag.y) * 5 / canvas.clientHeight;
      schedule();
    };
    const end = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (e.type === 'pointerup' && Math.hypot(dx, dy) < .05) setPlaying(!playing);
      yaw += dx; pitch += dy; dx = dy = 0; drag = null;
      schedule();
    };
    canvas.addEventListener('keydown', keyboard);
    canvas.addEventListener('pointerleave', leave);
    canvas.addEventListener('pointerdown', start);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    document.addEventListener('visibilitychange', schedule);
    media.addEventListener('change', motionChange);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      observer.disconnect();
      canvas.removeEventListener('keydown', keyboard);
      canvas.removeEventListener('pointerleave', leave);
      canvas.removeEventListener('pointerdown', start);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', end);
      canvas.removeEventListener('pointercancel', end);
      document.removeEventListener('visibilitychange', schedule);
      media.removeEventListener('change', motionChange);
    };
  }, []);
  return <canvas ref={ref} className="trefoil" role="button" tabIndex={0}
    aria-label={isZh ? '三叶结动画，按空格播放或暂停，方向键旋转' : 'Trefoil motion. Space to play or pause, arrow keys to rotate.'} />;
}
