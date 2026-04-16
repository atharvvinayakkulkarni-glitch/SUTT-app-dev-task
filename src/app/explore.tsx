import React, { useState, useCallback } from "react";
import { Text, View, StyleSheet, FlatList } from "react-native";
import { useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import UserCard from "../components/UserCard";
import ScreenNavArrows from "../components/ScreenNavArrows";

const DEFAULT_USERS = [
  {
    id: "1",
    name: "Alice Johnson",
    role: "Software Engineer",
    description: "Alice loves building scalable backend systems in Node.js and exploring cloud infrastructure.",
    color: "#4F46E5", 
  },
  {
    id: "2",
    name: "Bob Smith",
    role: "Product Designer",
    description: "Bob is passionate about user experience, accessibility, and creating beautiful minimalist interfaces.",
    color: "#E11D48",
  },
  {
    id: "3",
    name: "Charlie Davis",
    role: "Data Scientist",
    description: "Charlie spends his days training machine learning models and creating data visualizations in Python.",
    color: "#059669", 
  },
  {
    id: "4",
    name: "Diana Prince",
    role: "Project Manager",
    description: "Diana keeps the team on track, manages sprints, and ensures we deliver features on time.",
    color: "#D97706",
  },
  {
    id: "5",
    name: "Evan Wright",
    role: "Mobile Developer",
    description: "Evan is a React Native enthusiast who builds smooth, cross-platform mobile apps.",
    color: "#0284C7", 
  },
];

export default function Explore() {
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);
  const [users, setUsers] = useState<typeof DEFAULT_USERS>(DEFAULT_USERS);

  useFocusEffect(
    useCallback(() => {
      const loadCustomProfile = async () => {
        try {
          const savedProfile = await AsyncStorage.getItem("userProfile");
          if (savedProfile) {
            const { savedName, savedRole, savedDescription, savedColor } = JSON.parse(savedProfile);
            
            const customUser = {
              id: "custom-profile",
              name: savedName || "John Doe",
              role: savedRole || "Software Developer",
              description: savedDescription || "I love building apps and learning new technologies in my free time.",
              color: savedColor || "#4F46E5",
            };

            setUsers([customUser, ...DEFAULT_USERS]);
          } else {
            setUsers(DEFAULT_USERS);
          }
        } catch (error) {
          console.error("Failed to load profile in explore screen:", error);
        }
      };

      loadCustomProfile();
    }, [])
  );

  const renderUserCard = ({item}: { item: typeof DEFAULT_USERS[0] }) => {
    const isExpanded = expandedUserId === item.id;

    return (
      <UserCard 
        item={item} 
        isExpanded={isExpanded} 
        onPress={() => {
          setExpandedUserId(isExpanded ? null : item.id);
        }} 
      />
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Explore Profiles</Text>
      
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={renderUserCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <ScreenNavArrows 
        prevLink="/" prevLabel="Home" 
        nextLink="/profile" nextLabel="Profile" 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingBottom: 60, // Give some padding at the bottom so the FlatList doesn't hide behind the arrows
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  listContent: {
    padding: 20,
    gap: 16,
  },
});