import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";

interface ScreenNavArrowsProps {
  prevLink?: string;
  prevLabel?: string;
  nextLink?: string;
  nextLabel?: string;
}

export default function ScreenNavArrows({ prevLink, prevLabel, nextLink, nextLabel }: ScreenNavArrowsProps) {
  return (
    <View style={styles.container}>
      {prevLink ? (
        <Link href={prevLink as any} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.arrowText}>← {prevLabel}</Text>
          </Pressable>
        </Link>
      ) : (
        <View style={styles.placeholder} />
      )}

      {nextLink ? (
        <Link href={nextLink as any} asChild>
          <Pressable style={styles.button}>
            <Text style={styles.arrowText}>{nextLabel} →</Text>
          </Pressable>
        </Link>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 20,
    alignSelf: "center", // Ensures it stays centered when width is 100%
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#111827",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  arrowText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  placeholder: {
    width: 50,
  },
});