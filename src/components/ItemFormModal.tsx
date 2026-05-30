import React, { useEffect, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { CATEGORIES, Category, ClothingItem } from "../types";
import { colors, radius, spacing } from "../theme";
import CategoryChips from "./CategoryChips";

interface Props {
  visible: boolean;
  /** Item being edited, or null when adding a new one. */
  editing: ClothingItem | null;
  onClose: () => void;
  onSave: (data: Omit<ClothingItem, "id" | "createdAt">) => void;
}

export default function ItemFormModal({ visible, editing, onClose, onSave }: Props) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>(CATEGORIES[0]);
  const [color, setColor] = useState("");
  const [notes, setNotes] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  // Reset the form whenever the modal opens for a new item or a different edit.
  useEffect(() => {
    if (visible) {
      setName(editing?.name ?? "");
      setCategory(editing?.category ?? CATEGORIES[0]);
      setColor(editing?.color ?? "");
      setNotes(editing?.notes ?? "");
      setPhotoUri(editing?.photoUri ?? null);
    }
  }, [visible, editing]);

  async function pickPhoto(useCamera: boolean) {
    const perm = useCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(
        "Permission needed",
        `Please allow ${useCamera ? "camera" : "photo library"} access to add a photo.`
      );
      return;
    }
    const result = useCamera
      ? await ImagePicker.launchCameraAsync({ quality: 0.6 })
      : await ImagePicker.launchImageLibraryAsync({ quality: 0.6 });
    if (!result.canceled && result.assets.length > 0) {
      setPhotoUri(result.assets[0].uri);
    }
  }

  function handleSave() {
    if (!name.trim()) {
      Alert.alert("Name required", "Give this item a name first.");
      return;
    }
    onSave({
      name: name.trim(),
      category,
      color: color.trim(),
      notes: notes.trim(),
      photoUri,
    });
  }

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} hitSlop={12}>
            <Text style={styles.cancel}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.title}>{editing ? "Edit item" : "New item"}</Text>
          <TouchableOpacity onPress={handleSave} hitSlop={12}>
            <Text style={styles.save}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.body}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.photoWrap}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.photo} />
            ) : (
              <Text style={styles.photoPlaceholder}>👕</Text>
            )}
          </View>
          <View style={styles.photoButtons}>
            <TouchableOpacity style={styles.photoBtn} onPress={() => pickPhoto(false)}>
              <Text style={styles.photoBtnText}>Choose photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.photoBtn} onPress={() => pickPhoto(true)}>
              <Text style={styles.photoBtnText}>Take photo</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Linen button-up"
            placeholderTextColor={colors.textMuted}
          />

          <Text style={styles.label}>Category</Text>
          <CategoryChips
            categories={CATEGORIES}
            selected={category}
            onSelect={(c) => setCategory(c as Category)}
          />

          <Text style={[styles.label, styles.labelSpaced]}>Color</Text>
          <TextInput
            style={styles.input}
            value={color}
            onChangeText={setColor}
            placeholder="e.g. Cream"
            placeholderTextColor={colors.textMuted}
          />

          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, styles.notes]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Brand, fit, where you bought it…"
            placeholderTextColor={colors.textMuted}
            multiline
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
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
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  title: { fontSize: 17, fontWeight: "700", color: colors.text },
  cancel: { fontSize: 16, color: colors.textMuted },
  save: { fontSize: 16, fontWeight: "700", color: colors.accent },
  body: { padding: spacing.lg, paddingBottom: 60 },
  photoWrap: {
    height: 200,
    borderRadius: radius.lg,
    backgroundColor: colors.accentSoft,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  photo: { width: "100%", height: "100%" },
  photoPlaceholder: { fontSize: 64 },
  photoButtons: {
    flexDirection: "row",
    gap: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  photoBtn: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent,
    alignItems: "center",
  },
  photoBtnText: { color: colors.accent, fontWeight: "600" },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  labelSpaced: { marginTop: spacing.lg },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 16,
    color: colors.text,
    marginBottom: spacing.lg,
  },
  notes: { height: 90, textAlignVertical: "top" },
});
