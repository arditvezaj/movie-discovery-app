import { Pressable, View } from "react-native";
import { spacing, touch } from "../../theme";
import AppText from "../atoms/AppText";

type Props = { title: string; onSeeAll: () => void };

const SectionHeader = ({ title, onSeeAll }: Props) => (
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: spacing.lg,
      gap: spacing.md,
    }}
  >
    <AppText
      variant="section"
      accessibilityRole="header"
      style={{ flexShrink: 1 }}
    >
      {title}
    </AppText>
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`See all, ${title}`}
      onPress={onSeeAll}
      style={({ pressed }) => ({
        minHeight: touch,
        minWidth: touch,
        justifyContent: "center",
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <AppText variant="label" style={{ textDecorationLine: "underline" }}>
        See all
      </AppText>
    </Pressable>
  </View>
);

export default SectionHeader;
