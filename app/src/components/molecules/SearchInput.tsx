import { Pressable, TextInput, View } from "react-native";
import { radius, spacing, touch, type, useTheme } from "../../theme";
import Icon from "../atoms/Icon";

type Props = {
  text: string;
  setText: (text: string) => void;
  placeholder: string;
  autoFocus?: boolean;
};

const SearchInput = ({ text, setText, placeholder, autoFocus }: Props) => {
  const { colors, isDark } = useTheme();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        minHeight: 48,
        paddingLeft: spacing.md,
        borderRadius: radius.md,
        backgroundColor: colors.sunken,
      }}
    >
      <Icon name="search" size={20} color={colors.muted} />
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        accessibilityLabel={placeholder}
        autoFocus={autoFocus}
        autoCorrect={false}
        returnKeyType="search"
        keyboardAppearance={isDark ? "dark" : "light"}
        selectionColor={colors.star}
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: 48,
          paddingHorizontal: spacing.md,
          color: colors.text,
          fontFamily: type.body.fontFamily,
          fontSize: type.body.fontSize,
        }}
      />
      {!!text && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={() => setText("")}
          style={{
            width: touch,
            height: touch,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="close-circle" size={20} color={colors.muted} />
        </Pressable>
      )}
    </View>
  );
};

export default SearchInput;
