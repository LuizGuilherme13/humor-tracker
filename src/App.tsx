import {
  Inter_800ExtraBold,
  Inter_400Regular_Italic,
  Inter_400Regular,
  useFonts,
} from "@expo-google-fonts/inter";
import * as SplashScreen from "expo-splash-screen";
import { AppRoutes } from "./Routes";
import { NavigationContainer } from "@react-navigation/native";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded, err] = useFonts({
    regular: Inter_400Regular,
    italic: Inter_400Regular_Italic,
    extraBold: Inter_800ExtraBold,
  });

  useEffect(() => {
    if (loaded || err) {
      SplashScreen.hideAsync();
    }
  }, [loaded, err]);

  if (!loaded && !err) {
    return null;
  }

  return (
    <NavigationContainer>
      <AppRoutes />
    </NavigationContainer>
  );
}
