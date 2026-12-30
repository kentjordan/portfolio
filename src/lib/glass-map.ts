/** How far in from the edge the glass bends light, in pixels. */
const BEZEL = 20;

/**
 * The displacement map for a pill of glass, as an image. Red and green say
 * which way each point looks sideways and up or down; mid-gray means straight
 * through. Near the edge it looks inward, more the closer it gets, the way the
 * rounded rim of a real piece of glass does.
 */
export function glassMap(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return;

  const image = context.createImageData(width, height);
  const radius = height / 2;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // From the nearest point on the pill's center line to this pixel.
      const px = x + 0.5;
      const dx = px - Math.min(Math.max(px, radius), width - radius);
      const dy = y + 0.5 - radius;
      const length = Math.hypot(dx, dy) || 1;
      const nearEdge = Math.min(Math.max(1 - (radius - length) / BEZEL, 0), 1);
      const bend = nearEdge ** 2.4;

      const i = (y * width + x) * 4;
      image.data[i] = 128 - (dx / length) * bend * 127;
      image.data[i + 1] = 128 - (dy / length) * bend * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}
