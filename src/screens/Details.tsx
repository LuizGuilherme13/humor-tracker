import { Text, View } from "react-native";
import { useRoute } from "@react-navigation/native";
import { TRouteProps } from "../Routes";

export const DetailsPage = () => {
  const { params } = useRoute<TRouteProps<"Details">>();

  return (
    <View>
      <Text>Details Page</Text>
      <Text>{params.rate}</Text>
    </View>
  );
};
