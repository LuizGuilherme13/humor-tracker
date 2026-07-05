import { StyleSheet, Text, View } from "react-native";
import { theme } from "../themes/Theme";

interface IHeaderProps {
  name?: String | undefined;
}

export const Header = ({ name }: IHeaderProps) => {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.headerText}>
        Olá, <Text style={styles.headerBoldText}>Seu nome é?</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    padding: 16,
    alignItems: "center",
  },
  headerText: {
    fontSize: theme.fonts.sizes.title,
    fontFamily: theme.fonts.family.regular,
  },
  headerBoldText: {
    color: theme.colors.primary,
    fontFamily: theme.fonts.family.bold,
  },
});
