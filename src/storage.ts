import AsyncStorage from "@react-native-async-storage/async-storage";
import { ClothingItem } from "./types";

const STORAGE_KEY = "@money_bands/items";

export async function loadItems(): Promise<ClothingItem[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ClothingItem[]) : [];
  } catch (err) {
    console.warn("Failed to load items", err);
    return [];
  }
}

export async function saveItems(items: ClothingItem[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.warn("Failed to save items", err);
  }
}
