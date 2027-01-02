import { useEffect } from "react";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { persister, queryClient } from "./app/src/api/queryClient";
import { usesSampleFilms } from "./app/src/config";
import { Providers } from "./app/src/redux/provider";
import { fonts, useTheme } from "./app/src/theme";
import { RootStackParamList } from "./app/src/types/RootStackTypes";

import Home from "./app/src/screens/Home";
import Category from "./app/src/screens/Category";
import MovieDetails from "./app/src/screens/MovieDetails";

SplashScreen.preventAutoHideAsync().catch(() => {});

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  const { colors, isDark } = useTheme();
  const [fontsLoaded, fontError] = useFonts(fonts);
  const isReady = fontsLoaded || !!fontError;

  useEffect(() => {
    if (isReady) SplashScreen.hideAsync().catch(() => {});
  }, [isReady]);

  if (!isReady) return null;

  const base = isDark ? DarkTheme : DefaultTheme;

  return (
    <Providers>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{
          persister,
          // Keeps invented films out of the real cache, and the other way round.
          buster: usesSampleFilms ? "sample" : "tmdb",
        }}
      >
        <SafeAreaProvider>
          <NavigationContainer
            theme={{
              ...base,
              colors: {
                ...base.colors,
                background: colors.background,
                text: colors.text,
              },
            }}
            documentTitle={{
              formatter: (options) =>
                options?.title
                  ? `${options.title} | Movie Discovery`
                  : "Movie Discovery",
            }}
          >
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Home" component={Home} />
              <Stack.Screen
                name="Category"
                component={Category}
                options={{ title: "Films" }}
              />
              <Stack.Screen
                name="MovieDetails"
                component={MovieDetails}
                options={({ route }) => ({ title: route.params.title })}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistQueryClientProvider>
    </Providers>
  );
};

export default App;
