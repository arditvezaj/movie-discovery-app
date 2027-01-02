import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { QueryClient, onlineManager } from "@tanstack/react-query";
import { isAxiosError } from "axios";

// The browser tells TanStack Query by itself when the connection drops. Phones need NetInfo.
if (Platform.OS !== "web") {
  NetInfo.configure({ reachabilityShouldRun: () => false });
  onlineManager.setEventListener((setOnline) =>
    NetInfo.addEventListener((state) => setOnline(state.isConnected !== false)),
  );
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 60 * 24,
      // Asking again doesn't help when TMDB refused the request itself.
      retry: (failures, error) => {
        const status = isAxiosError(error) ? error.response?.status : undefined;
        return failures < 2 && !(status && status >= 400 && status < 500);
      },
    },
  },
});

export const persister = createAsyncStoragePersister({ storage: AsyncStorage });
