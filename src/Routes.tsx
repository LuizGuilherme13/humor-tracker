import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { HomePage } from "./screens/Home";
import { DetailsPage } from "./screens/Details";
import { SetUserNamePage } from "./screens/SetUserName";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "./shared/themes/Theme";

type TScreenDefinitions = {
  Home: undefined;
  Details: { rate: number };
  SetUserName: undefined;
};

const Stack = createNativeStackNavigator<TScreenDefinitions>();

export const AppRoutes = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
      screenLayout={({ children }) => <SafeAreaView>{children}</SafeAreaView>}
    >
      <Stack.Screen name="Home" component={HomePage} />
      <Stack.Group
        screenOptions={{ presentation: "formSheet", sheetCornerRadius: 24 }}
      >
        <Stack.Screen
          name="Details"
          component={DetailsPage}
          options={{ sheetAllowedDetents: [0.8, 0.95] }}
        />
        <Stack.Screen
          name="SetUserName"
          component={SetUserNamePage}
          options={{ sheetAllowedDetents: [0.4, 0.6] }}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
};

export type TNavigationScreenProps =
  NativeStackNavigationProp<TScreenDefinitions>;

export type TRouteProps<T extends keyof TScreenDefinitions> = RouteProp<
  TScreenDefinitions,
  T
>;
