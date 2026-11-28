/**
 * Dotted-globe renderer for the opening of the home journey. Plain canvas 2D:
 * an orthographic projection of precomputed land dots
 * (scripts/build-globe-dots.mjs) plus great-circle flight arcs that converge
 * on Ulaanbaatar.
 */

export interface GlobeDots {
  land: number[];
  mongolia: number[];
}

export interface GlobeFrame {
  /** Longitude / latitude at the centre of the view, in degrees. */
  lon: number;
  lat: number;
  /** 1 = whole globe in view. */
  zoom: number;
  /** 0 → 1, how far the flight arcs have drawn. */
  arcs: number;
  /** 0 → 1, how strongly Mongolia glows. */
  glow: number;
  /** Shift of the globe's centre, as a share of the canvas width / height. */
  offsetX?: number;
  offsetY?: number;
}

/** Ulaanbaatar, where every arc lands. */
export const DESTINATION: [number, number] = [106.92, 47.92];

/** Where travellers set off from: Tokyo, Seoul, Berlin, London, New York, Sydney, Istanbul, Singapore. */
const ORIGINS: [number, number][] = [
  [139.69, 35.69],
  [126.98, 37.57],
  [13.4, 52.52],
  [-0.13, 51.51],
  [-74.0, 40.71],
  [151.21, -33.87],
  [28.98, 41.01],
  [103.82, 1.35],
];

const RAD = Math.PI / 180;

type Vec3 = [number, number, number];

function toVector(lon: number, lat: number): Vec3 {
  const l = lon * RAD;
  const p = lat * RAD;
  return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
}

/** Points along the great circle from a to b (spherical interpolation). */
function greatCircle(a: [number, number], b: [number, number], steps: number): Vec3[] {
  const va = toVector(...a);
  const vb = toVector(...b);
  const dot = Math.min(1, Math.max(-1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const omega = Math.acos(dot);
  const sin = Math.sin(omega) || 1;
  const points: Vec3[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const ka = Math.sin((1 - t) * omega) / sin;
    const kb = Math.sin(t * omega) / sin;
    points.push([va[0] * ka + vb[0] * kb, va[1] * ka + vb[1] * kb, va[2] * ka + vb[2] * kb]);
  }
  return points;
}

export class GlobeRenderer {
  private readonly ctx: CanvasRenderingContext2D;
  private readonly land: Float32Array;
  private readonly mongolia: Float32Array;
  private readonly arcs: Vec3[][];
  private width = 0;
  private height = 0;
  private dpr = 1;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    dots: GlobeDots,
    private readonly options: { lite: boolean },
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D unavailable");
    this.ctx = ctx;
    // Lite mode (phones) keeps every other land dot.
    const land = options.lite ? dots.land.filter((_, i) => Math.floor(i / 2) % 2 === 0) : dots.land;
    this.land = Float32Array.from(land);
    this.mongolia = Float32Array.from(dots.mongolia);
    this.arcs = ORIGINS.map((origin) => greatCircle(origin, DESTINATION, 64));
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, this.options.lite ? 1.5 : 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.round(rect.width * this.dpr);
    this.canvas.height = Math.round(rect.height * this.dpr);
  }

  draw(frame: GlobeFrame) {
    const { ctx, width, height, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const base = Math.min(width, height) * (width < 640 ? 0.42 : 0.36);
    const radius = base * frame.zoom;
    const cx = width * (0.5 + (frame.offsetX ?? 0));
    const cy = height * (0.5 + (frame.offsetY ?? 0));

    const l0 = frame.lon * RAD;
    const p0 = frame.lat * RAD;
    const sinP0 = Math.sin(p0);
    const cosP0 = Math.cos(p0);

    // Orthographic projection of a lon/lat point. Returns depth (> 0 = facing us).
    const project = (lon: number, lat: number, out: { x: number; y: number; z: number }) => {
      const p = lat * RAD;
      const d = lon * RAD - l0;
      const cosP = Math.cos(p);
      const sinP = Math.sin(p);
      const cosD = Math.cos(d);
      out.x = cx + radius * cosP * Math.sin(d);
      out.y = cy - radius * (cosP0 * sinP - sinP0 * cosP * cosD);
      out.z = sinP0 * sinP + cosP0 * cosP * cosD;
    };

    // Sphere body: a faint disc so the globe reads as solid.
    const body = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.35, radius * 0.1, cx, cy, radius);
    body.addColorStop(0, "rgba(46, 75, 109, 0.55)");
    body.addColorStop(1, "rgba(11, 21, 34, 0.9)");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    const point = { x: 0, y: 0, z: 0 };
    const dotSize = Math.max(0.9, Math.min(2.6, 1.15 * Math.sqrt(frame.zoom))) * (width < 640 ? 0.9 : 1);

    // Land.
    ctx.fillStyle = "rgb(217, 226, 236)";
    for (let i = 0; i < this.land.length; i += 2) {
      project(this.land[i]!, this.land[i + 1]!, point);
      if (point.z <= 0.02) continue;
      if (point.x < -4 || point.x > width + 4 || point.y < -4 || point.y > height + 4) continue;
      ctx.globalAlpha = 0.18 + point.z * 0.55;
      ctx.fillRect(point.x - dotSize / 2, point.y - dotSize / 2, dotSize, dotSize);
    }

    // Mongolia, glowing copper as the camera arrives.
    const glow = frame.glow;
    ctx.fillStyle = "rgb(226, 185, 140)";
    if (glow > 0) {
      ctx.shadowColor = "rgba(226, 185, 140, 0.9)";
      ctx.shadowBlur = 6 * glow;
    }
    const mongoliaSize = dotSize * (1 + glow * 0.35);
    for (let i = 0; i < this.mongolia.length; i += 2) {
      project(this.mongolia[i]!, this.mongolia[i + 1]!, point);
      if (point.z <= 0.02) continue;
      ctx.globalAlpha = (0.45 + point.z * 0.4) * (0.55 + glow * 0.45);
      ctx.fillRect(point.x - mongoliaSize / 2, point.y - mongoliaSize / 2, mongoliaSize, mongoliaSize);
    }
    ctx.shadowBlur = 0;

    // Flight arcs, lifted above the surface, converging on Ulaanbaatar.
    if (frame.arcs > 0) {
      ctx.lineWidth = Math.max(1, 1.25 * Math.sqrt(frame.zoom));
      ctx.lineCap = "round";
      this.arcs.forEach((arc, index) => {
        // Stagger: arcs start one after another.
        const start = index * 0.06;
        const local = Math.min(1, Math.max(0, (frame.arcs - start) / (1 - 0.06 * (this.arcs.length - 1))));
        if (local <= 0) return;
        const last = Math.max(1, Math.floor(local * (arc.length - 1)));
        let drawing = false;
        let head: { x: number; y: number } | null = null;
        ctx.beginPath();
        for (let i = 0; i <= last; i++) {
          const v = arc[i]!;
          const t = i / (arc.length - 1);
          const lift = 1 + 0.16 * Math.sin(Math.PI * t);
          const lon = Math.atan2(v[1], v[0]) / RAD;
          const lat = Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD;
          project(lon, lat, point);
          const x = cx + (point.x - cx) * lift;
          const y = cy + (point.y - cy) * lift;
          const outside = (x - cx) ** 2 + (y - cy) ** 2 > radius * radius;
          const visible = point.z > 0 || outside;
          if (!visible) {
            drawing = false;
            continue;
          }
          if (drawing) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          drawing = true;
          head = { x, y };
        }
        const gradientAlpha = 0.35 + 0.5 * local;
        ctx.globalAlpha = gradientAlpha;
        ctx.strokeStyle = "rgb(226, 185, 140)";
        ctx.stroke();
        if (head && local < 1) {
          ctx.globalAlpha = 1;
          ctx.fillStyle = "rgb(255, 250, 242)";
          ctx.beginPath();
          ctx.arc(head.x, head.y, ctx.lineWidth * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    // Ulaanbaatar marker with a soft pulse ring.
    project(DESTINATION[0], DESTINATION[1], point);
    if (point.z > 0) {
      ctx.globalAlpha = 0.25 + glow * 0.5;
      ctx.strokeStyle = "rgb(226, 185, 140)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(point.x, point.y, 6 + glow * 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgb(255, 250, 242)";
      ctx.beginPath();
      ctx.arc(point.x, point.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Limb light: a thin rim that sells the sphere.
    ctx.globalAlpha = 1;
    const rim = ctx.createRadialGradient(cx, cy, radius * 0.92, cx, cy, radius * 1.04);
    rim.addColorStop(0, "rgba(138, 163, 191, 0)");
    rim.addColorStop(0.7, "rgba(138, 163, 191, 0.22)");
    rim.addColorStop(1, "rgba(138, 163, 191, 0)");
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.04, 0, Math.PI * 2);
    ctx.fill();
  }
}
