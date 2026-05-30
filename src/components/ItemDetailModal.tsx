import React from "react";
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import { ClothingItem } from "../types";
import { colors, radius, spacing } from "../theme";

interface Props {
  item: ClothingItem | null;
  onClose: () => void;
  onEdit: (item: ClothingItem) => void;
  onDelete: (id: string) => void;
}

export default function ItemDetailModal({ item, onClose, onEdit, onDelete }: Props) {
  if (!item) return null;

  function confirmDelete() {
    if (!item) return;
    Alert.alert("Delete item", `Remove "${item.name}" from your closet?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => onDelete(item.id) },
    ]);
  }

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <View style={styles.flex}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} hitSlop={12}>
            <Text style={styles.close}>Close</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onEdit(item)} hitSlop={12}>
            <Text style={styles.edit}>Edit</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.body}>
          <View style={styles.photoWrap}>
            {item.photoUri ? (
              <Image source={{ uri: item.photoUri }} style={styles.photo} />
            ) : (
              <Text style={styles.photoPlaceholder}>👕</Text>
            )}
          </View>

          <Text style={styles.name}>{item.name}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.category}</Text>
          </View>

          {!!item.color && (
            <Detail label="Color" value={item.color} />
          )}
          {!!item.notes && <Detail label="Notes" value={item.notes} />}
          <Detail
            label="Added"
            value={new Date(item.createdAt).toLocaleDateString()}
          />

          <TouchableOpacity style={styles.deleteBtn} onPress={confirmDelete}>
            <Text style={styles.deleteText}>Delete item</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
    paddingBottom: spacing.md,
  },
  close: { fontSize: 16, color: colors.textMuted },
  edit: { fontSize: 16, fontWeight: "700", color: colors.accent },
  body: { padding: spacing.lg, paddingBottom: 60 },
  photoWrap: {
    height: 280,
    borderRadius: radius.lg,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  photo: { width: "100%", height: "100%" },
  photoPlaceholder: { fontSize: 80 },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text,
    marginTop: spacing.lg,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: colors.accentSoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.lg,
    marginTop: spacing.sm,
  },
  badgeText: { color: colors.accent, fontWeight: "700", fontSize: 13 },
  detailRow: {
    marginTop: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing.md,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  detailValue: { fontSize: 16, color: colors.text, lineHeight: 22 },
  deleteBtn: {
    marginTop: spacing.xl * 1.5,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.danger,
    alignItems: "center",
  },
  deleteText: { color: colors.danger, fontWeight: "700", fontSize: 16 },
});
