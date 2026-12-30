const SIZE = 24;
const thumbnails = new WeakMap<HTMLImageElement, Uint8ClampedArray | null>();

const brightness = (r: number, g: number, b: number) =>
  (0.299 * r + 0.587 * g + 0.114 * b) / 255;

/** A picture shrunk to a few pixels, to look its brightness up in. */
function thumbnail(image: HTMLImageElement) {
  const known = thumbnails.get(image);
  if (known !== undefined) return known;
  if (!image.complete || !image.naturalWidth) return null;
  let pixels: Uint8ClampedArray | null = null;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIZE;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context?.drawImage(image, 0, 0, SIZE, SIZE);
    pixels = context?.getImageData(0, 0, SIZE, SIZE).data ?? null;
  } catch {
    // Not readable; the color behind the picture is used instead.
  }
  thumbnails.set(image, pixels);
  return pixels;
}

/** How bright the page is at a point, from 0 to 1, ignoring what's in `skip`. */
function brightnessAt(x: number, y: number, skip: Element) {
  for (const element of document.elementsFromPoint(x, y)) {
    if (skip.contains(element) || element.contains(skip)) continue;

    if (element instanceof HTMLImageElement) {
      const pixels = thumbnail(element);
      const box = element.getBoundingClientRect();
      const column = Math.floor(((x - box.left) / box.width) * SIZE);
      const row = Math.floor(((y - box.top) / box.height) * SIZE);
      const i = (row * SIZE + column) * 4;
      if (pixels && pixels[i + 3] > 128)
        return brightness(pixels[i], pixels[i + 1], pixels[i + 2]);
    }

    const [r, g, b, alpha = 1] =
      getComputedStyle(element).backgroundColor.match(/[\d.]+/g)?.map(Number) ??
      [];
    if (alpha > 0.5) return brightness(r, g, b);
  }
  return 1; // the white of the page itself
}

/**
 * How bright the page is behind an element, at its brightest. Not the average:
 * white labels need every part behind them dark, but dark ones on light glass
 * can be read over anything.
 */
export function backdropBrightness(element: Element) {
  const box = element.getBoundingClientRect();
  const across = [0.04, 0.19, 0.34, 0.5, 0.66, 0.81, 0.96];
  const down = [0.12, 0.88];
  return Math.max(
    ...down.flatMap((dy) => {
      // The bar slides in from above the window, where there's nothing to read.
      const y = Math.max(box.top + box.height * dy, 0);
      return across.map((dx) =>
        brightnessAt(box.left + box.width * dx, y, element),
      );
    }),
  );
}
