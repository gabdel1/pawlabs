/**
 * Photo handling shared by the breed identifier and the buttons that feed it.
 *
 * The identifier is reachable from the homepage and every breed page, and the
 * quickest way in is to pick the photo right there. The photo is shrunk in the
 * browser, parked in sessionStorage for the length of one navigation, and
 * picked up by the identifier page — it is never uploaded from the page the
 * visitor started on.
 */

const PENDING_KEY = 'bid:pending-photo';

/**
 * Decode and shrink in the browser. Re-encoding through a canvas also drops
 * EXIF — including GPS — so the location a phone embeds never leaves the
 * device. createImageBitmap applies EXIF orientation, so portraits stay upright.
 */
export async function preparePhoto(file: File, maxEdge = 1024): Promise<string> {
  let source: ImageBitmap | HTMLImageElement;
  try {
    source = await createImageBitmap(file);
  } catch {
    source = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }
  const w = source.width, h = source.height;
  const scale = Math.min(1, maxEdge / Math.max(w, h));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  if ('close' in source) source.close();
  return canvas.toDataURL('image/jpeg', 0.85);
}

/** Park a prepared photo for the identifier page. False if storage refused it. */
export function stashPendingPhoto(dataUrl: string): boolean {
  try {
    sessionStorage.setItem(PENDING_KEY, dataUrl);
    return true;
  } catch {
    return false;
  }
}

/** The parked photo, if any. Removed as it is read, so a reload starts clean. */
export function takePendingPhoto(): string | null {
  try {
    const dataUrl = sessionStorage.getItem(PENDING_KEY);
    if (dataUrl) sessionStorage.removeItem(PENDING_KEY);
    return dataUrl;
  } catch {
    return null;
  }
}
