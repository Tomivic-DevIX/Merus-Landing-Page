import { cacheLife } from "next/cache";

import type { ServiceArea } from "./area-types";

export type { ServiceArea };

type ApiArea = {
  code: string;
  name: string;
  active: boolean;
  boundary?: { type: string; coordinates: number[][][][] };
};

// Shown under the name.
const REGION: Record<string, string> = { ilorin: "Kwara State" };

const API = process.env.MERUS_API_URL ?? "https://staging-api.merusride.com/v1";

// Live areas from the MERUS platform.
export async function getServiceAreas(): Promise<ServiceArea[]> {
  "use cache";
  cacheLife("minutes");
  try {
    const res = await fetch(`${API}/service-areas`, { headers: { Accept: "application/json" } });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiArea[] | { data: ApiArea[] };
    const list = Array.isArray(json) ? json : json.data;
    return list
      .filter((a) => a.active)
      .map((a) => ({
        code: a.code,
        name: a.name,
        region: REGION[a.code] ?? a.name,
        ring: (a.boundary?.coordinates?.[0]?.[0] ?? []).map((p) => [p[0], p[1]] as [number, number]),
      }));
  } catch {
    return [];
  }
}
