import { Pressable } from "react-native";
import { radius, spacing, useTheme } from "../../theme";
import AppText from "./AppText";
import Icon, { IconName } from "./Icon";

type Props = {
  title: string;
  onPress: () => void;
  icon?: IconName;
  role?: "button" | "link";
};

const Button = ({ title, onPress, icon, role = "button" }: Props) => {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={title}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 48,
        alignSelf: "flex-start",
        maxWidth: "100%",
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        borderRadius: radius.md,
        backgroundColor: colors.accent,
        opacity: pressed ? 0.75 : 1,
      })}
    >
      <AppText variant="label" color="onAccent" style={{ flexShrink: 1 }}>
        {title}
      </AppText>
      {icon && <Icon name={icon} size={18} color={colors.onAccent} />}
    </Pressable>
  );
};

export default Button;
