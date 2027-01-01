import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

const publicDir = path.resolve(process.cwd(), "public");

export function imageDimensions(src: string, entry: string) {
  try {
    const file = fs.realpathSync(path.resolve(publicDir, "." + decodeURIComponent(src)));
    if (!src.startsWith("/") || !file.startsWith(publicDir + path.sep)) {
      throw new Error("Expected a local image under public/");
    }
    const { width, height, orientation } = imageSize(fs.readFileSync(file));
    if (!width || !height) throw new Error("Invalid image dimensions");
    // EXIF orientations 5–8 display with the axes swapped.
    return orientation && orientation >= 5 && orientation <= 8
      ? { width: height, height: width }
      : { width, height };
  } catch (cause) {
    throw new Error(`${entry}: cannot read image ${src}`, { cause });
  }
}
