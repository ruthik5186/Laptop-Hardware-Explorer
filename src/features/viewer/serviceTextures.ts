import { projection } from './projection';

// Bounds in the uncropped 697 × 942 portrait, with a small alignment margin.
// Each component samples only its own crop, even after isolation or explosion.
export const crops: Record<string, [number, number, number, number]> = {
  study_board: [478, 354, 557, 506],
  study_memory: [436, 74, 670, 256],
  study_battery: [99, 436, 406, 916],
  study_hdd: [408, 624, 630, 922],
  study_fan: [74, 184, 289, 453],
  study_heatsink: [29, 168, 76, 438],
  study_heatpipe: [47, 86, 379, 449],
  study_wifi: [405, 501, 484, 598],
  study_rtc: [549, 508, 623, 585],
};

export function extractCrop(image: HTMLImageElement, bounds: [number, number, number, number]) {
  const [x, y, width, height] = bounds;
  const w = width * image.naturalWidth, h = height * image.naturalHeight;
  const scale = Math.min(1, 2048 / Math.max(w, h));
  const patch = document.createElement('canvas');
  patch.width = Math.max(1, Math.round(w * scale));
  patch.height = Math.max(1, Math.round(h * scale));
  const context = patch.getContext('2d');
  if (!context) throw Error('Cannot extract texture');
  context.drawImage(image, x * image.naturalWidth, y * image.naturalHeight, w, h,
    0, 0, patch.width, patch.height);
  return patch;
}

// The loose module lies diagonally across the sockets. Its own four corners
// define the laminate plane independently of the chassis alignment sliders.
export const moduleWarp = projection([
  [441/697,174/942], [630/697,80/942], [665/697,160/942], [479/697,250/942],
])!;
