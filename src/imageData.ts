// AUTO-GENERATED FILE. Do not edit by hand.
// Run `npm run generate:imageData` after adding/removing images.

export type ImageItem = {
  src: string;
  isEgg: boolean;
};

export const EGGS: string[] = [
  "/eggs/egg_001.jpg",
  "/eggs/egg_002.jpg",
  "/eggs/egg_003.jpg",
  "/eggs/egg_004.jpg",
  "/eggs/egg_005.jpg",
  "/eggs/egg_006.jpg"
];

export const EGGNTS: string[] = [
  "/eggnts/eggnt_001.jpg",
  "/eggnts/eggnt_002.jpg",
  "/eggnts/eggnt_003.jpg",
  "/eggnts/eggnt_004.jpg",
  "/eggnts/eggnt_005.jpg"
];

export const ALL_IMAGES: ImageItem[] = [
  ...EGGS.map((src) => ({ src, isEgg: true })),
  ...EGGNTS.map((src) => ({ src, isEgg: false })),
];
