import imageMap from "../content/image-map.json";

const map = imageMap as Record<string, string[]>;

export function imageFor(slug: string, index = 0): string {
  const entry = map[slug];
  if (Array.isArray(entry) && entry.length > 0) {
    return entry[index] || entry[0];
  }
  return `/images/${slug}.jpg`;
}
