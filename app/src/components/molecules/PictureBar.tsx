import { ReactNode } from "react";
import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { spacing, touch, useTheme } from "../../theme";
import AppText from "../atoms/AppText";

type Props = {
  title: string;
  /** False while the picture is behind the bar, true once the page has scrolled past it. */
  solid: boolean;
  /** Shows the title on top of the picture too. */
  titleOnPicture?: boolean;
  left?: ReactNode;
  right?: ReactNode;
};

export const pictureBarHeight = touch + spacing.sm * 2;

/** The bar above a full-width picture. It turns solid when the text would run beneath it. */
const PictureBar = ({ title, solid, titleOnPicture, left, right }: Props) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        paddingTop: insets.top,
        backgroundColor: solid ? colors.background : undefined,
        borderBottomWidth: 1,
        borderBottomColor: solid ? colors.line : "transparent",
      }}
    >
      <StatusBar style={solid ? "auto" : "light"} />
      {!solid && (
        <LinearGradient
          pointerEvents="none"
          colors={["rgba(8,18,15,0.72)", "rgba(8,18,15,0)"]}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: insets.top + pictureBarHeight,
          }}
        />
      )}
      <View
        pointerEvents="box-none"
        style={{
          height: pictureBarHeight,
          flexDirection: "row",
          alignItems: "center",
          gap: spacing.md,
          paddingHorizontal: spacing.lg,
        }}
      >
        {left}
        <View pointerEvents="none" style={{ flex: 1 }}>
          {(solid || titleOnPicture) && (
            <AppText
              variant="item"
              numberOfLines={1}
              maxFontSizeMultiplier={1.4}
              style={!solid && { color: "#FFFFFF" }}
            >
              {title}
            </AppText>
          )}
        </View>
        {right}
      </View>
    </View>
  );
};

export default PictureBar;
