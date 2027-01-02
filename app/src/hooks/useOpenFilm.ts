import { useCallback } from "react";
import { useNavigation } from "@react-navigation/native";
import type { Movie } from "../types/Movie";
import type { RootStackNavigationProp } from "../types/RootStackTypes";

export function useOpenFilm() {
  const navigation = useNavigation<RootStackNavigationProp>();
  return useCallback(
    (film: Movie) =>
      navigation.navigate("MovieDetails", { id: film.id, title: film.title }),
    [navigation],
  );
}
