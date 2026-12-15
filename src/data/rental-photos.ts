import { images, type ImageKey } from "@/data/images";
import type { ImageAsset } from "@/types/common";

/**
 * A photo of the same model as a self-drive rental (not the actual vehicle), matched on the vehicle's name.
 * Used by the Transportation page and the Journey Builder's rental picker.
 */
const PHOTOS: [RegExp, ImageKey][] = [
  [/land cruiser/i, "rentalLandCruiser200"],
  [/lexus/i, "rentalLexusLx"],
  [/musso/i, "rentalMusso"],
  [/alphard/i, "rentalAlphard"],
  [/hiace/i, "rentalHiace"],
  [/starex/i, "rentalStarex"],
  [/bus/i, "rentalCoachBus"],
];

export function rentalPhoto(name: string): ImageAsset | null {
  const key = PHOTOS.find(([re]) => re.test(name))?.[1];
  return key ? images[key] : null;
}
