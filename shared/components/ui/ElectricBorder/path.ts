/* Arc-length geometry of a rounded rectangle centred on the origin, so the current can be placed and spawned along the border. */

const HALF_PI = Math.PI / 2;

export type BorderPath = {
  hx: number;
  hy: number;
  r: number;
  vr: number;
  ax: number;
  ay: number;
  quarter: number;
  perimeter: number;
};

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const roundBox = (x: number, y: number, hx: number, hy: number, r: number) => {
  const qx = Math.abs(x) - (hx - r);
  const qy = Math.abs(y) - (hy - r);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
};

export const pathOf = (
  width: number,
  height: number,
  radius: number,
  offset: number
): BorderPath => {
  const hx = Math.max(1, width / 2 + offset);
  const hy = Math.max(1, height / 2 + offset);
  const r = clamp(radius + offset, 0, Math.min(hx, hy));
  const vr = Math.min(r + 48, Math.min(hx, hy));
  const ax = hx - vr;
  const ay = hy - vr;
  const quarter = ax + ay + HALF_PI * vr;
  return { hx, hy, r, vr, ax, ay, quarter, perimeter: quarter * 4 };
};

export const pointOn = (path: BorderPath, s: number) => {
  const { hx, hy, r, vr, ax, ay, quarter, perimeter } = path;
  const u = ((s % perimeter) + perimeter) % perimeter;
  const part = Math.min(3, Math.floor(u / quarter));
  const rest = u - part * quarter;
  const local = part % 2 ? quarter - rest : rest;
  let x: number;
  let y: number;
  if (local <= ax) {
    x = local;
    y = -hy;
  } else if (local <= ax + HALF_PI * vr) {
    const angle = vr > 0 ? (local - ax) / vr : 0;
    const dx = Math.sin(angle);
    const dy = -Math.cos(angle);
    let low = 0;
    let high = vr + r + 2;
    for (let step = 0; step < 18; step++) {
      const mid = (low + high) / 2;
      if (roundBox(ax + dx * mid, -ay + dy * mid, hx, hy, r) < 0) low = mid;
      else high = mid;
    }
    x = ax + dx * low;
    y = -ay + dy * low;
  } else {
    x = hx;
    y = -ay + (local - ax - HALF_PI * vr);
  }
  const px = x * (part >= 2 ? -1 : 1);
  const py = y * (part === 1 || part === 2 ? -1 : 1);
  const nx = roundBox(px + 0.5, py, hx, hy, r) - roundBox(px - 0.5, py, hx, hy, r);
  const ny = roundBox(px, py + 0.5, hx, hy, r) - roundBox(px, py - 0.5, hx, hy, r);
  const length = Math.hypot(nx, ny) || 1;
  return { x: px, y: py, nx: nx / length, ny: ny / length };
};

export const nearestOn = (path: BorderPath, x: number, y: number) => {
  const { ax, ay, vr, quarter } = path;
  const qx = Math.abs(x) - ax;
  const qy = Math.abs(y) - ay;
  let t: number;
  if (qx > 0 && qy > 0) t = ax + vr * Math.atan2(qx, qy);
  else if (qx > qy) t = ax + HALF_PI * vr + ay - Math.abs(y);
  else t = Math.abs(x);
  t = clamp(t, 0, quarter);
  if (x >= 0) return y < 0 ? t : 2 * quarter - t;
  return y < 0 ? 4 * quarter - t : 2 * quarter + t;
};
