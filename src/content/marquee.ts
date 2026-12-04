/**
 * The moving strip under the home opening: brands or materials the store works with.
 * Luxury Mobileri names no brands or materials, so the strip is empty (and off in config.ts).
 */
import type { Text } from "./categories";

export const marquee: { name: string; note: Text | null; logo: string | null }[] = [];
