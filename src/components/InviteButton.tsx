import React from "react";
import { Pressable, Text, StyleSheet, Alert, Platform } from "react-native";

interface InviteButtonProps {
  userName: string;
}

export default function InviteButton({ userName }: InviteButtonProps) {
  const handleInvite = () => {
      Alert.alert("Success", `Invite sent to ${userName}!`);
  };

  return (
    <Pressable style={styles.button} onPress={handleInvite}>
      <Text style={styles.buttonText}>Invite {userName.split(" ")[0]}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#10B981", // An elegant emerald green
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
    alignSelf: "flex-start", // Keeps the button from taking full width
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
});