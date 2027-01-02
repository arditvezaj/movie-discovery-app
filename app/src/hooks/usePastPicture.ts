import { useCallback, useState } from "react";
import type { NativeScrollEvent, NativeSyntheticEvent } from "react-native";

/** Turns true when the page has scrolled past a point. Renders again only when that changes. */
export function usePastPicture(point: number) {
  const [isPast, setIsPast] = useState(false);
  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) =>
      setIsPast(event.nativeEvent.contentOffset.y > point),
    [point],
  );
  return { isPast, onScroll };
}
