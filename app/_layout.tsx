import {
  IBMPlexMono_400Regular,
  useFonts,
} from "@expo-google-fonts/ibm-plex-mono";
import { Stack } from "expo-router";
export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "IBMPlexMono-Regular": IBMPlexMono_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#121212" },
      }}
    ></Stack>
  );
}
