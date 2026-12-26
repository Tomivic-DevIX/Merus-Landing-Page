export type Point = [number, number];

// Corners of each live area on its map picture, in the picture's own 1200 by 600 units.
export const AREA_FRAMES: Record<string, { src: string; corners: Point[] }> = {
  ilorin: { src: "/img/maps/ilorin-clean.jpg", corners: [[336, 71], [864, 71], [864, 529], [336, 529]] },
  oyo: { src: "/img/maps/oyo-clean.jpg", corners: [[398, 70], [802, 70], [802, 530], [398, 530]] },
};

export const hasAreaMap = (code: string) => code in AREA_FRAMES;
