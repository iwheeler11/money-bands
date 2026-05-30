import React from "react";
import { Image, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { ClothingItem } from "../types";
import { colors, radius, spacing } from "../theme";

interface Props {
  item: ClothingItem;
  width: number;
  onPress: (item: ClothingItem) => void;
}

/** A single tappable closet item shown in the grid. */
export default function ItemCard({ item, width, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.card, { width }]}
      activeOpacity={0.85}
      onPress={() => onPress(item)}
    >
      <View style={[styles.thumb, { height: width }]}>
        {item.photoUri ? (
          <Image source={{ uri: item.photoUri }} style={styles.image} />
        ) : (
          <Text style={styles.placeholder}>👕</Text>
        )}
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.meta} numberOfLines={1}>
        {item.color ? `${item.color} · ` : ""}
        {item.category}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.lg,
  },
  thumb: {
    width: "100%",
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    fontSize: 40,
  },
  name: {
    marginTop: spacing.sm,
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  meta: {
    marginTop: 2,
    fontSize: 13,
    color: colors.textMuted,
  },
});
