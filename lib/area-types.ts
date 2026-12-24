export type ServiceArea = {
  code: string;
  name: string;
  region: string;
  // [lng, lat] pairs of the outer ring.
  ring: [number, number][];
};

// "Ilorin and Oyo State".
export function joinNames(areas: ServiceArea[]) {
  const names = areas.map((a) => a.name);
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
