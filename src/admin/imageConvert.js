// Turns any picture (JPG, PNG, big photos…) into a small WebP data URI, in the browser,
// before it is saved. Keeps the free Redis database small.
const TARGET_BYTES = 55 * 1024; // final size aimed for
const SIZES = [1000, 800, 640, 480, 360, 240]; // longest side in pixels, tried in order
const QUALITIES = [0.82, 0.72, 0.62, 0.5, 0.4];

const toBlob = (canvas, quality) => new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality));
const toDataUri = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new Error('Could not read the image'));
  reader.readAsDataURL(blob);
});

export async function convertToWebP(file, { targetBytes = TARGET_BYTES } = {}) {
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') {
    throw new Error('Please choose a JPG, PNG or WebP picture');
  }
  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error('This picture could not be opened. Try another file.');
  }

  let best = null;
  for (const side of SIZES) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    for (const quality of QUALITIES) {
      const blob = await toBlob(canvas, quality);
      if (!blob || blob.type !== 'image/webp') throw new Error('This browser cannot create WebP pictures');
      if (!best || blob.size < best.size) best = blob;
      if (blob.size <= targetBytes) {
        bitmap.close?.();
        return { dataUri: await toDataUri(blob), bytes: blob.size, width: canvas.width, height: canvas.height };
      }
    }
  }
  bitmap.close?.();
  return { dataUri: await toDataUri(best), bytes: best.size, width: 0, height: 0 };
}
