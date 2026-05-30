import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
  StyleSheet,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native";
import { CATEGORIES, ClothingItem } from "./src/types";
import { loadItems, saveItems } from "./src/storage";
import { colors, spacing } from "./src/theme";
import CategoryChips from "./src/components/CategoryChips";
import ItemCard from "./src/components/ItemCard";
import ItemFormModal from "./src/components/ItemFormModal";
import ItemDetailModal from "./src/components/ItemDetailModal";

const ALL = "All";
const GRID_GAP = spacing.lg;
const NUM_COLUMNS = 2;

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [items, setItems] = useState<ClothingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>(ALL);
  const [formVisible, setFormVisible] = useState(false);
  const [editing, setEditing] = useState<ClothingItem | null>(null);
  const [selected, setSelected] = useState<ClothingItem | null>(null);

  const { width } = useWindowDimensions();
  const cardWidth = (width - GRID_GAP * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

  // Load persisted items on first mount.
  useEffect(() => {
    loadItems().then((stored) => {
      setItems(stored);
      setLoading(false);
    });
  }, []);

  // Persist whenever items change (after the initial load).
  useEffect(() => {
    if (!loading) saveItems(items);
  }, [items, loading]);

  const filtered = useMemo(() => {
    const sorted = [...items].sort((a, b) => b.createdAt - a.createdAt);
    if (filter === ALL) return sorted;
    return sorted.filter((i) => i.category === filter);
  }, [items, filter]);

  function openAdd() {
    setEditing(null);
    setFormVisible(true);
  }

  function openEdit(item: ClothingItem) {
    setSelected(null);
    setEditing(item);
    setFormVisible(true);
  }

  function handleSave(data: Omit<ClothingItem, "id" | "createdAt">) {
    if (editing) {
      setItems((prev) =>
        prev.map((i) => (i.id === editing.id ? { ...i, ...data } : i))
      );
    } else {
      setItems((prev) => [
        { ...data, id: makeId(), createdAt: Date.now() },
        ...prev,
      ]);
    }
    setFormVisible(false);
    setEditing(null);
  }

  function handleDelete(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setSelected(null);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>Money Bands</Text>
          <Text style={styles.subtitle}>
            {items.length} {items.length === 1 ? "item" : "items"} in your closet
          </Text>
        </View>
      </View>

      <View style={styles.filterBar}>
        <CategoryChips
          categories={[ALL, ...CATEGORIES]}
          selected={filter}
          onSelect={setFilter}
        />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.accent} />
        </View>
      ) : filtered.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyEmoji}>🧺</Text>
          <Text style={styles.emptyTitle}>
            {filter === ALL ? "Your closet is empty" : `No ${filter.toLowerCase()} yet`}
          </Text>
          <Text style={styles.emptyBody}>
            Tap the + button to add your first piece.
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(i) => i.id}
          numColumns={NUM_COLUMNS}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => (
            <ItemCard item={item} width={cardWidth} onPress={setSelected} />
          )}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={openAdd} activeOpacity={0.85}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <ItemFormModal
        visible={formVisible}
        editing={editing}
        onClose={() => {
          setFormVisible(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />

      <ItemDetailModal
        item={selected}
        onClose={() => setSelected(null)}
        onEdit={openEdit}
        onDelete={handleDelete}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  brand: { fontSize: 30, fontWeight: "800", color: colors.text },
  subtitle: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  filterBar: { paddingVertical: spacing.sm },
  grid: { paddingHorizontal: GRID_GAP, paddingTop: spacing.sm, paddingBottom: 100 },
  column: { gap: GRID_GAP },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl },
  emptyEmoji: { fontSize: 56, marginBottom: spacing.md },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: colors.text },
  emptyBody: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.xs,
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    right: spacing.xl,
    bottom: spacing.xl,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  fabText: { color: colors.white, fontSize: 32, lineHeight: 36, fontWeight: "300" },
});
