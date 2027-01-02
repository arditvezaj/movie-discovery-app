import { Text, TextProps } from "react-native";
import { Colors, TypeVariant, type, useTheme } from "../../theme";

type Props = TextProps & { variant?: TypeVariant; color?: keyof Colors };

/** Large titles grow less with the system text size, so long ones still fit the screen. */
const maxScale: Partial<Record<TypeVariant, number>> = {
  hero: 1.3,
  title: 1.4,
  section: 1.6,
};

const AppText = ({
  variant = "body",
  color = "text",
  style,
  ...props
}: Props) => {
  const { colors } = useTheme();
  return (
    <Text
      maxFontSizeMultiplier={maxScale[variant]}
      style={[type[variant], { color: colors[color] }, style]}
      {...props}
    />
  );
};

export default AppText;
