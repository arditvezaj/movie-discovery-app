import { useColorScheme } from "react-native";
import { SofiaSans_400Regular } from "@expo-google-fonts/sofia-sans/400Regular";
import { SofiaSans_600SemiBold } from "@expo-google-fonts/sofia-sans/600SemiBold";
import { SofiaSansExtraCondensed_800ExtraBold } from "@expo-google-fonts/sofia-sans-extra-condensed/800ExtraBold";

/** Light is the cinema with the house lights up, dark is the auditorium once they go down. */
const light = {
  background: "#F3F7F4",
  surface: "#FFFFFF",
  sunken: "#E3EBE6",
  line: "#CFDAD4",
  text: "#12241F",
  muted: "#4C6159",
  star: "#9A6200",
  /** Filled controls: butter yellow with dark text in both modes. */
  accent: "#F4C542",
  onAccent: "#12241F",
  selected: "#12241F",
  onSelected: "#F3F7F4",
};

export type Colors = typeof light;

const dark: Colors = {
  background: "#122B25",
  surface: "#1E3D35",
  sunken: "#1E3D35",
  line: "#35564C",
  text: "#F1F6F0",
  muted: "#A8BCB4",
  star: "#F4C542",
  accent: "#F4C542",
  onAccent: "#12241F",
  selected: "#F1F6F0",
  onSelected: "#12241F",
};

export function useTheme() {
  const isDark = useColorScheme() === "dark";
  return { colors: isDark ? dark : light, isDark };
}

/** Flat print inks for the drawn posters: paper, two shapes, text. */
export type Inks = {
  paper: string;
  first: string;
  second: string;
  text: string;
  /** The status bar that can be read on this paper. */
  statusBar: "light" | "dark";
};

export const posterInks: Inks[] = [
  {
    paper: "#F2C14B",
    first: "#C5432C",
    second: "#14483F",
    text: "#12241F",
    statusBar: "dark",
  },
  {
    paper: "#1F3A5F",
    first: "#F08F74",
    second: "#F4E3C1",
    text: "#F7EEDC",
    statusBar: "light",
  },
  {
    paper: "#A9D4BE",
    first: "#C5432C",
    second: "#14483F",
    text: "#12241F",
    statusBar: "dark",
  },
  {
    paper: "#B93E29",
    first: "#F4E3C1",
    second: "#F2C14B",
    text: "#FBF1DF",
    statusBar: "light",
  },
  {
    paper: "#14483F",
    first: "#F2C14B",
    second: "#E98A6D",
    text: "#F3F0DC",
    statusBar: "light",
  },
  {
    paper: "#9CC7DB",
    first: "#1F3A5F",
    second: "#F6EBD3",
    text: "#12243A",
    statusBar: "dark",
  },
  {
    paper: "#F0957C",
    first: "#1F3A5F",
    second: "#F7E6C4",
    text: "#1B2230",
    statusBar: "dark",
  },
];

export const ticketInks = ["#F2C14B", "#A9D4BE", "#F0A58F", "#9CC7DB"];
export const ticketText = "#12241F";

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 20,
  xl: 32,
  xxl: 48,
} as const;
export const radius = { sm: 4, md: 10, full: 999 } as const;

/** The smallest comfortable touch target. */
export const touch = 44;
/** Keeps lines readable on tablets and wide browser windows. */
export const maxContentWidth = 720;

export const fonts = {
  SofiaSans_400Regular,
  SofiaSans_600SemiBold,
  SofiaSansExtraCondensed_800ExtraBold,
};

const display = "SofiaSansExtraCondensed_800ExtraBold";
const regular = "SofiaSans_400Regular";
const semibold = "SofiaSans_600SemiBold";

export const displayFont = display;

export const type = {
  hero: { fontFamily: display, fontSize: 60, lineHeight: 60 },
  title: { fontFamily: display, fontSize: 46, lineHeight: 49 },
  section: { fontFamily: display, fontSize: 32, lineHeight: 36 },
  item: { fontFamily: display, fontSize: 24, lineHeight: 27 },
  body: { fontFamily: regular, fontSize: 17, lineHeight: 25 },
  label: { fontFamily: semibold, fontSize: 16, lineHeight: 21 },
  small: { fontFamily: regular, fontSize: 15, lineHeight: 20 },
} as const;

export type TypeVariant = keyof typeof type;
