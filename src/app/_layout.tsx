import { Stack } from "expo-router";
import { ImageBackground, StyleSheet } from "react-native";

export default function RootLayout() {
  return (
      <Stack
        screenOptions={{
          headerTransparent: true,
          headerStyle: {
            backgroundColor: "transparent",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: "transparent",
          },
        }}
      >
        <Stack.Screen name="Index" options={{ title: "Home" }} />
        <Stack.Screen name="Explore" options={{ title: "Explore" }} />
        <Stack.Screen name="Profile" options={{ title: "User Profile" }} />
      </Stack>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});