import type { ImageMetadata } from 'astro';
import { drawingInfo } from './data';

type Module = { default: ImageMetadata };
const assets = import.meta.glob<Module>('../assets/**/*.{jpg,jpeg,png,webp,avif,svg}', { eager: true });
const scans = import.meta.glob<Module>('../content/portfolio/drawings/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp}', { eager: true });

/** Looks up src/assets/<folder>/<file>. An empty filename means "no image yet". */
export function asset(folder: string, file?: string): ImageMetadata | undefined {
  if (!file) return undefined;
  const found = assets[`../assets/${folder}/${file}`];
  if (!found) throw new Error(`Image not found: src/assets/${folder}/${file}`);
  return found.default;
}

const all = Object.entries(scans)
  .map(([path, mod]) => {
    const file = path.split('/').pop()!;
    const info = drawingInfo.find((d) => d.file === file);
    const title = info?.title ?? file.replace(/\.\w+$/, '').replace(/[-_]+/g, ' ');
    return {
      file,
      title,
      image: mod.default,
      alt: info?.alt ?? `Drawing: ${title}`,
      details: [info?.medium, info?.date].filter(Boolean).join(', '),
      order: info?.order ?? 999,
      placeholder: file.startsWith('placeholder'),
    };
  })
  .sort((a, b) => a.order - b.order || a.file.localeCompare(b.file));

// The placeholder tiles disappear as soon as one real drawing is added.
const real = all.filter((d) => !d.placeholder);
export const drawings = real.length ? real : all;
export const onlyPlaceholders = real.length === 0;
