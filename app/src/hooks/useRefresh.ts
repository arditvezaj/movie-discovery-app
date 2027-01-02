import { useCallback, useState } from "react";
import { onlineManager } from "@tanstack/react-query";

/** Loads again when the person asks for it. The spinner shows only for that, not for background updates. */
export function useRefresh(load: () => Promise<unknown>) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    // Offline, the request would wait for a connection and the spinner with it.
    if (!onlineManager.isOnline()) return;
    setIsRefreshing(true);
    await load();
    setIsRefreshing(false);
  }, [load]);

  return { isRefreshing, refresh };
}
