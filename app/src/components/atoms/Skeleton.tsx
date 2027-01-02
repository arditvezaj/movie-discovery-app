import { useEffect, useRef } from "react";
import { Animated, Platform, StyleProp, View, ViewStyle } from "react-native";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { radius, useTheme } from "../../theme";

/** One soft pulse for everything inside, so the placeholders breathe together. */
export const SkeletonGroup = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) => {
  const reducedMotion = useReducedMotion();
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (reducedMotion) return;
    const step = (toValue: number) =>
      Animated.timing(opacity, {
        toValue,
        duration: 800,
        useNativeDriver: Platform.OS !== "web",
      });
    const pulse = Animated.loop(Animated.sequence([step(0.45), step(1)]));
    pulse.start();
    return () => {
      pulse.stop();
      opacity.setValue(1);
    };
  }, [reducedMotion, opacity]);

  return (
    <Animated.View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Loading films"
      style={[{ opacity }, style]}
    >
      {children}
    </Animated.View>
  );
};

export const Bone = ({ style }: { style: ViewStyle }) => {
  const { colors } = useTheme();
  return (
    <View
      style={[
        { backgroundColor: colors.sunken, borderRadius: radius.sm },
        style,
      ]}
    />
  );
};
