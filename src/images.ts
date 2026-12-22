import type { ImageMetadata } from 'astro';

// Uses src/assets/profile.jpg, school.jpg and collin.jpg (or .png, .webp) when they exist,
// and the placeholder until then.
const files = import.meta.glob<ImageMetadata>(
  ['./assets/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', './assets/placeholders/*.png'],
  { eager: true, import: 'default' },
);
export const pick = (name: string) => {
  const own = Object.keys(files).find((path) => path.startsWith(`./assets/${name}.`));
  return files[own ?? `./assets/placeholders/${name}.png`];
};

export const profilePhoto = pick('profile');
