import { Button } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Text, View } from "react-native";
import { TNavigationScreenProps } from "../Routes";
import { theme } from "../shared/themes/Theme";
import { Header } from "../shared/components/Header";

export const HomePage = () => {
  const navigation = useNavigation<TNavigationScreenProps>();

  return (
    <View>
      <Header />
      <Text style={{ fontFamily: theme.fonts.family.bold }}>Home Page</Text>
      <Button onPress={() => navigation.navigate("Details", { rate: 1 })}>
        Go to Details
      </Button>

      <Button onPress={() => navigation.navigate("SetUserName")}>
        Go to SetUserName
      </Button>
    </View>
  );
};
