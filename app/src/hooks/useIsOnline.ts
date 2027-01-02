import { useSyncExternalStore } from "react";
import { onlineManager } from "@tanstack/react-query";

const isOnline = () => onlineManager.isOnline();

export const useIsOnline = () =>
  useSyncExternalStore(
    (listener) => onlineManager.subscribe(listener),
    isOnline,
    isOnline,
  );
