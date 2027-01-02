import Ionicons from "@expo/vector-icons/Ionicons";

export type IconName = keyof typeof Ionicons.glyphMap;

type Props = { name: IconName; size: number; color: string };

/** Icons only repeat what the text or label beside them says, so screen readers skip them. */
const Icon = (props: Props) => (
  <Ionicons
    {...props}
    accessible={false}
    accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants"
    aria-hidden
  />
);

export default Icon;
