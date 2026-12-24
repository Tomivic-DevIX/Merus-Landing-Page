import { NextResponse, type NextRequest } from "next/server";

const API = process.env.MERUS_API_URL ?? "https://staging-api.merusride.com/v1";
const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const fail = (error: string, status = 502) => NextResponse.json({ error }, { status });

async function geocode(q: string) {
  if (!KEY) return null;
  const url = `https://maps.googleapis.com/maps/api/geocode/json?region=ng&address=${encodeURIComponent(q)}&key=${KEY}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return null;
  const data = (await res.json()) as { results?: { formatted_address: string; geometry: { location: { lat: number; lng: number } } }[] };
  const hit = data.results?.[0];
  return hit ? { lat: hit.geometry.location.lat, lng: hit.geometry.location.lng, label: hit.formatted_address } : null;
}

// Staging sends no CORS headers, so the site asks through here.
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  let lat = Number(p.get("lat"));
  let lng = Number(p.get("lng"));
  let label: string | null = null;
  const q = p.get("q")?.trim();

  if (q) {
    if (q.length > 160) return fail("Use a shorter address.", 400);
    const hit = await geocode(q);
    if (!hit) return fail("We could not find that address. Try adding the area or city.", 404);
    ({ lat, lng, label } = hit);
  }

  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180 || (lat === 0 && lng === 0)) {
    return fail("Type an address or share your location.", 400);
  }

  try {
    const res = await fetch(`${API}/service-areas/check?lat=${lat}&lng=${lng}`, { cache: "no-store" });
    if (!res.ok) return fail("The area check is not available right now. Try again in a minute.");
    const data = (await res.json()) as { inside: boolean; area_code: string | null };
    return NextResponse.json({ inside: data.inside, area: data.area_code, label, lat, lng });
  } catch {
    return fail("The area check is not available right now. Try again in a minute.");
  }
}
