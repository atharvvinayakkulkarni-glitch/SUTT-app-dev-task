import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#f4511e', 
        },
        headerTintColor: '#fff', 
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen 
        name="index" 
        options={{ title: 'Home' }} 
      />
      <Stack.Screen 
        name="explore" 
        options={{ title: 'Explore' }} 
      />
      <Stack.Screen 
        name="profile" 
        options={{ title: 'User Profile' }} 
      />
    </Stack>
  );
}