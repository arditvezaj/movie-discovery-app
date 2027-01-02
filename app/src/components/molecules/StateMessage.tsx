import { View } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import { spacing, useTheme } from "../../theme";
import AppText from "../atoms/AppText";
import Button from "../atoms/Button";

type Props = {
  title: string;
  body: string;
  /** Off while the keyboard is open, so the button stays above it. */
  picture?: boolean;
  action?: { title: string; onPress: () => void };
};

/** A full message in place of films: an empty screen in front of the seats, and what to do next. */
const StateMessage = ({ title, body, picture = true, action }: Props) => {
  const { colors } = useTheme();
  return (
    <View
      style={{
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xl,
        gap: spacing.md,
      }}
    >
      {picture && (
        <Svg width={132} height={84} viewBox="0 0 132 84" aria-hidden>
          <Path d="M0 0H132L114 50H18Z" fill={colors.accent} />
          <Rect
            x={6}
            y={62}
            width={34}
            height={22}
            rx={8}
            fill={colors.muted}
          />
          <Rect
            x={49}
            y={62}
            width={34}
            height={22}
            rx={8}
            fill={colors.muted}
          />
          <Rect
            x={92}
            y={62}
            width={34}
            height={22}
            rx={8}
            fill={colors.muted}
          />
        </Svg>
      )}
      <View accessibilityLiveRegion="polite" style={{ gap: spacing.xs }}>
        <AppText variant="section" accessibilityRole="header">
          {title}
        </AppText>
        <AppText color="muted">{body}</AppText>
      </View>
      {action && <Button {...action} />}
    </View>
  );
};

export default StateMessage;
