import { useEffect } from "react";
import { Platform } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { useTheme } from "../theme";

/** On the web, colours the browser's bar and the page edges like the open screen. */
export function useBrowserColors(top: string) {
  const { colors } = useTheme();
  const isFocused = useIsFocused();

  useEffect(() => {
    if (Platform.OS !== "web" || !isFocused) return;
    document.body.style.backgroundColor = colors.background;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.append(meta);
    }
    meta.setAttribute("content", top);
  }, [top, colors.background, isFocused]);
}
