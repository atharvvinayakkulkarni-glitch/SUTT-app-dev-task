import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import InviteButton from "./InviteButton";

interface User {
  id: string;
  name: string;
  role: string;
  description: string;
  color: string;
}

interface UserCardProps {
  item: User;
  isExpanded: boolean;
  onPress: () => void;
}

export default function UserCard({ item, isExpanded, onPress }: UserCardProps) {
  return (
    <Pressable
      style={[styles.card, isExpanded && styles.cardExpanded]}
      onPress={onPress}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.avatar, { backgroundColor: item.color }]}>
          <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.userRole}>{item.role}</Text>
        </View>
      </View>

      {isExpanded && (
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>{item.description}</Text>
          {/* Add the Invite Component here to show up when expanded */}
          <InviteButton userName={item.name} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  cardExpanded: {
    borderColor: "#CBD5E1",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  userInfo: {
    marginLeft: 16,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  userRole: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 2,
  },
  descriptionContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  descriptionText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#4B5563",
  },
});