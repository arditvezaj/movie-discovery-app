import { memo } from "react";
import { Pressable, View } from "react-native";
import { useOpenFilm } from "../../hooks/useOpenFilm";
import { radius, spacing, useTheme } from "../../theme";
import type { Movie } from "../../types/Movie";
import { spokenFilm } from "../../utils/film";
import AppText from "../atoms/AppText";
import FilmFacts from "../atoms/FilmFacts";
import FilmImage from "../atoms/FilmImage";

export const itemPoster = { width: 80, height: 120 };

/** A film in a full list. */
const MovieItem = ({ film }: { film: Movie }) => {
  const { colors } = useTheme();
  const openFilm = useOpenFilm();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spokenFilm(film)}
      onPress={() => openFilm(film)}
      style={({ pressed }) => ({
        flexDirection: "row",
        gap: spacing.lg - spacing.xs,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        backgroundColor: pressed ? colors.sunken : undefined,
      })}
    >
      <View
        style={{
          borderRadius: radius.sm,
          overflow: "hidden",
          alignSelf: "flex-start",
        }}
      >
        <FilmImage film={film} kind="poster" {...itemPoster} />
      </View>
      <View style={{ flex: 1, gap: spacing.xs, justifyContent: "center" }}>
        <AppText variant="item" numberOfLines={2}>
          {film.title}
        </AppText>
        <FilmFacts film={film} genres={1} />
        {!!film.overview && (
          <AppText variant="small" color="muted" numberOfLines={2}>
            {film.overview}
          </AppText>
        )}
      </View>
    </Pressable>
  );
};

export default memo(MovieItem);
