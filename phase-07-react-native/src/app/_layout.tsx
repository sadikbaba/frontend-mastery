import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="details/[id]"
        options={{
          title: "",
          headerTransparent: true,
          headerShadowVisible: false,
          headerBackTitle: "Back", // hides iOS back text next to the arrow
        }}
      />
    </Stack>
  );
}
