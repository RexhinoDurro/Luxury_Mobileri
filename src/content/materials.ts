import type { Text } from "./categories";

/**
 * Materials and finishes the store names. Luxury Mobileri names none in text (FACTS.md: the
 * photos show white, grey and black fronts, wood-coloured panels, marble- and stone-look panels,
 * glass and LED lighting, but no materials are stated), so the list is empty and the section is
 * off. TODO(client): which boards, finishes and fittings they use.
 */
export type Material = { name: Text; text: Text; photo?: string; categories?: string[] };

export const materials: Material[] = [];

export function materialsFor(category?: string) {
  return materials.filter((m) => !category || !m.categories || m.categories.includes(category));
}
