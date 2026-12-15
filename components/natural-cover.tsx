import type { ComponentProps } from "react";

import { Cover } from "@/components/ui";
import { getImageSize } from "@/lib/images";

/** Widest shape we allow before cropping. */
const WIDEST = 21 / 9;

/**
 * A cover that takes the photo's own shape, so nothing is cut off. Very tall
 * or very wide images are held to a sensible range and cropped around their
 * subject. `tallest` is the tallest shape allowed (width / height): keep it
 * near landscape for full-width heroes so a portrait doesn't tower over the
 * page. Falls back to `fallback` when the size can't be read.
 */
export async function NaturalCover({
  fallback = "16 / 10",
  tallest = 4 / 5,
  ...props
}: Omit<ComponentProps<typeof Cover>, "ratio"> & { fallback?: string; tallest?: number }) {
  const size = props.src ? await getImageSize(props.src) : null;
  let ratio = fallback;
  let crop = true;
  if (size) {
    const own = size.width / size.height;
    const r = Math.min(WIDEST, Math.max(tallest, own));
    ratio = `${Math.round(r * 1000)} / 1000`;
    crop = r !== own; // only crop when the shape had to be held in range
  }
  return <Cover {...props} ratio={ratio} crop={crop} />;
}
