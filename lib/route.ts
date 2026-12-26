// A real Ilorin route and small helpers for following it on a map.

// Stadium Road to Sabo Line, from the Google Routes API (Google's encoded polyline format).
export const STADIUM_TO_SABO =
  "}gwr@{`vZSoBSkDDs@FSLQXQ`@K`Fu@QkGiCIcHPgDViAuMUyJg@cIO{FCwC@oFE[?c@XcFQkEMsAEUQg@[e@sAeA{FuDoCeBs@W_Ci@sGoA_@K]Qk@]GNk@v@oC`CeBdBYTi@TcA\\eFpDwC`@S@YC_AQAEeAaAiAu@mB_Bw@k@_Ae@q@Uw@QoAQeAGa@@gAG?x@U?";

export type LngLat = [number, number];


/** Google's encoded polyline format to [lng, lat] pairs. */
export function decode(str: string): LngLat[] {
  const out: LngLat[] = [];
  let i = 0;
  let lat = 0;
  let lng = 0;
  while (i < str.length) {
    for (const which of [0, 1]) {
      let shift = 0;
      let result = 0;
      let b: number;
      do {
        b = str.charCodeAt(i++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      const d = result & 1 ? ~(result >> 1) : result >> 1;
      if (which === 0) lat += d;
      else lng += d;
    }
    out.push([lng / 1e5, lat / 1e5]);
  }
  return out;
}

const rad = (d: number) => (d * Math.PI) / 180;

export function metres(a: LngLat, b: LngLat) {
  const dLat = rad(b[1] - a[1]);
  const dLng = rad(b[0] - a[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

export function bearing(a: LngLat, b: LngLat) {
  const y = Math.sin(rad(b[0] - a[0])) * Math.cos(rad(b[1]));
  const x = Math.cos(rad(a[1])) * Math.sin(rad(b[1])) - Math.sin(rad(a[1])) * Math.cos(rad(b[1])) * Math.cos(rad(b[0] - a[0]));
  return (Math.atan2(y, x) * 180) / Math.PI;
}

/** Distance marks along a path, a point at any distance, and a heading that looks a little ahead. */
export function follow(path: LngLat[]) {
  const marks = [0];
  for (let i = 1; i < path.length; i++) marks.push(marks[i - 1] + metres(path[i - 1], path[i]));
  const total = marks[marks.length - 1];
  const at = (d: number): LngLat => {
    let i = 1;
    let hi = marks.length - 1;
    while (i < hi) {
      const mid = (i + hi) >> 1;
      if (marks[mid] >= d) hi = mid;
      else i = mid + 1;
    }
    const f = Math.min(1, Math.max(0, (d - marks[i - 1]) / (marks[i] - marks[i - 1] || 1)));
    const a = path[i - 1];
    const b = path[i];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  };
  const heading = (d: number, back = 30, ahead = 90) => bearing(at(Math.max(0, d - back)), at(Math.min(total, d + ahead)));
  return { total, at, heading };
}

/** The same path with its corners rounded over about `reach` metres, so a camera on it never jerks. */
export function smooth(path: LngLat[], reach = 10, step = 4): LngLat[] {
  const { total, at } = follow(path);
  const n = Math.max(1, Math.round(total / step));
  const out: LngLat[] = [];
  for (let k = 0; k <= n; k++) {
    const d = (k / n) * total;
    // The window shrinks to nothing at both ends, so the path still starts and stops in the same place.
    const r = Math.min(reach, d, total - d);
    let x = 0;
    let y = 0;
    let sum = 0;
    for (let j = -4; j <= 4; j++) {
      const w = 5 - Math.abs(j);
      const p = at(d + (j / 4) * r);
      x += p[0] * w;
      y += p[1] * w;
      sum += w;
    }
    out.push([x / sum, y / sum]);
  }
  return out;
}

/** The difference between two headings, from -180 to 180. */
export const gap = (from: number, to: number) => ((((to - from + 180) % 360) + 360) % 360) - 180;

/** Turns from one heading toward another by a share, the short way round. */
export const turn = (from: number, to: number, share: number) => from + gap(from, to) * share;
