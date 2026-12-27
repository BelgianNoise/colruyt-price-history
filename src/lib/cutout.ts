import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  AlphaAction,
  Channels,
  ImageMagick,
  MagickColors,
  MagickFormat,
  Percentage,
  initializeImageMagick,
} from "@imagemagick/magick-wasm";

const magickLoaded = readFile(
  join(
    process.cwd(),
    "node_modules/@imagemagick/magick-wasm/dist/x86/magick.wasm",
  ),
).then((wasm) => initializeImageMagick(wasm));

// Colruyt's product photos have a white background. This makes the white around the
// product transparent (not the white inside it) and trims what is left.
export async function cutOutProduct(photo: ArrayBuffer) {
  await magickLoaded;
  return ImageMagick.read(new Uint8Array(photo), (image) => {
    image.borderColor = MagickColors.White;
    image.border(1);
    image.alpha(AlphaAction.Set);
    image.colorFuzz = new Percentage(4);
    image.floodFill(MagickColors.Transparent, 0, 0);
    image.trim();
    image.resetPage();
    image.blur(0, 0.7, Channels.Alpha);
    image.quality = 88;
    return image.write(MagickFormat.WebP, (webp) => new Uint8Array(webp));
  });
}
