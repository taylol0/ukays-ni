import { Stack } from "expo-router";
import GearProvider from "../contexts/GearContext";

export default function RootLayout() {
  return (
    <GearProvider>
    <Stack screenOptions={{ headerShown:false }}>
      <Stack.Screen name="index"/>
      <Stack.Screen name="signup"/>
    </Stack>
    </GearProvider>
  )
}
