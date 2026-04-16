import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface ProfilePreviewProps {
  color: string;
  name: string;
  role: string;
}

export default function ProfilePreview({ color, name, role }: ProfilePreviewProps) {
  return (
    <View style={styles.previewCard}>
      <View style={[styles.avatar, { backgroundColor: color }]}>
        <Text style={styles.avatarText}>{name ? name.charAt(0).toUpperCase() : "?"}</Text>
      </View>
      <View style={styles.previewInfo}>
        <Text style={styles.previewName}>{name || "Your Name"}</Text>
        <Text style={styles.previewRole}>{role || "Your Role"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  previewCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
  previewInfo: {
    marginLeft: 16,
    flex: 1,
  },
  previewName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1F2937",
  },
  previewRole: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 4,
  },
});