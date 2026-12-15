/**
 * Helpers for CMS images hosted on Cloudinary, so covers keep the important
 * part of a photo in view instead of cutting through people and slides.
 */

const CLOUDINARY = /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//;

export function isCloudinary(src: string): boolean {
  return CLOUDINARY.test(src);
}

/** "16 / 10" → "16:10", the form Cloudinary's ar_ parameter expects. */
function toAspect(ratio: string): string {
  return ratio.replace(/\s+/g, "").replace("/", ":");
}

/**
 * When an image must fill a fixed shape, let Cloudinary choose the crop
 * (g_auto finds faces and the main subject) instead of always cutting the
 * centre. Other hosts are returned untouched.
 */
export function smartCrop(src: string, ratio: string): string {
  if (!isCloudinary(src)) return src;
  return src.replace(/\/image\/upload\//, `/image/upload/c_fill,g_auto,ar_${toAspect(ratio)}/`);
}

/** The image's own width and height, read once from Cloudinary and cached for a day. */
export async function getImageSize(src: string): Promise<{ width: number; height: number } | null> {
  if (!isCloudinary(src)) return null;
  try {
    const res = await fetch(src.replace(/\/image\/upload\//, "/image/upload/fl_getinfo/"), {
      next: { revalidate: 86400 },
    } as RequestInit);
    if (!res.ok) return null;
    const info = (await res.json()) as { input?: { width?: number; height?: number } };
    const { width, height } = info.input ?? {};
    return width && height ? { width, height } : null;
  } catch {
    return null;
  }
}
