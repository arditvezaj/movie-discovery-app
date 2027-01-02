import { Pressable } from "react-native";
import { radius, touch, useTheme } from "../../theme";
import Icon, { IconName } from "./Icon";

type Props = {
  icon: IconName;
  label: string;
  onPress: () => void;
};

/** A round button on a solid disc, so it stays readable on top of any picture. */
const IconButton = ({ icon, label, onPress }: Props) => {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: touch,
        height: touch,
        borderRadius: radius.full,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: pressed ? colors.sunken : colors.background,
      })}
    >
      <Icon name={icon} size={24} color={colors.text} />
    </Pressable>
  );
};

export default IconButton;
