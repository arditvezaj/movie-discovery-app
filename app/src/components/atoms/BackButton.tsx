import { Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { RootStackNavigationProp } from "../../types/RootStackTypes";
import IconButton from "./IconButton";

const BackButton = () => {
  const navigation = useNavigation<RootStackNavigationProp>();
  return (
    <IconButton
      icon={Platform.OS === "android" ? "arrow-back" : "chevron-back"}
      label="Back"
      // The browser can open a film directly, with nothing to go back to.
      onPress={() =>
        navigation.canGoBack()
          ? navigation.goBack()
          : navigation.navigate("Home")
      }
    />
  );
};

export default BackButton;
