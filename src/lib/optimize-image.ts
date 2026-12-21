const MAX_SIDE = 1600; // sharp enough for the largest photo on the site
const TARGET_BYTES = 1.5 * 1024 * 1024;
const QUALITIES = [0.82, 0.65, 0.5];

const encode = (canvas: HTMLCanvasElement, type: string, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

/** Makes a photo small enough to upload: at most 1600 px wide or high, and compressed. */
export async function optimizeImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("This photo could not be opened. Choose a JPG, PNG or WebP file.");
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("This photo could not be prepared. Please try another one.");
  // JPEG has no transparency, so see-through parts become white instead of black.
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  let best: Blob | null = null;
  for (const quality of QUALITIES) {
    best = await encode(canvas, "image/jpeg", quality);
    if (best && best.size <= TARGET_BYTES) break;
  }
  if (!best) throw new Error("This photo could not be prepared. Please try another one.");
  // A small photo that is already well compressed stays as it is.
  if (scale === 1 && file.size <= best.size) return file;
  return new File([best], `${file.name.replace(/\.[^.]+$/, "")}.jpg`, { type: "image/jpeg" });
}
