import { Pressable, View } from "react-native";
import { radius, spacing, touch, useTheme } from "../../theme";
import AppText from "../atoms/AppText";
import Icon from "../atoms/Icon";

type Props = { text: string; onRetry?: () => void };

/** One line above films that are still shown: no connection, or a refresh that failed. */
const Notice = ({ text, onRetry }: Props) => {
  const { colors } = useTheme();
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        minHeight: touch,
        marginHorizontal: spacing.lg,
        paddingHorizontal: spacing.md,
        borderRadius: radius.md,
        backgroundColor: colors.sunken,
      }}
    >
      <Icon
        name={onRetry ? "alert-circle-outline" : "cloud-offline-outline"}
        size={20}
        color={colors.text}
      />
      <AppText variant="small" style={{ flex: 1, paddingVertical: spacing.sm }}>
        {text}
      </AppText>
      {onRetry && (
        <Pressable
          accessibilityRole="button"
          onPress={onRetry}
          style={{ minHeight: touch, justifyContent: "center" }}
        >
          <AppText variant="label" style={{ textDecorationLine: "underline" }}>
            Try again
          </AppText>
        </Pressable>
      )}
    </View>
  );
};

export default Notice;
