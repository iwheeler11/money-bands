export type Category =
  | "Tops"
  | "Bottoms"
  | "Dresses"
  | "Outerwear"
  | "Shoes"
  | "Accessories";

export const CATEGORIES: Category[] = [
  "Tops",
  "Bottoms",
  "Dresses",
  "Outerwear",
  "Shoes",
  "Accessories",
];

export interface ClothingItem {
  id: string;
  name: string;
  category: Category;
  color: string;
  notes: string;
  /** Local URI of the item photo, or null if none was added. */
  photoUri: string | null;
  /** Epoch millis the item was added. */
  createdAt: number;
}
