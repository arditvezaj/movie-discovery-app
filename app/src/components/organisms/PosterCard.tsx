import { memo } from "react";
import { Pressable, View } from "react-native";
import { useOpenFilm } from "../../hooks/useOpenFilm";
import { radius, spacing } from "../../theme";
import type { Movie } from "../../types/Movie";
import { spokenFilm } from "../../utils/film";
import AppText from "../atoms/AppText";
import FilmFacts from "../atoms/FilmFacts";
import FilmImage from "../atoms/FilmImage";

const width = 136;
export const posterSize = { width, height: width * 1.5 };

const PosterCard = ({ film }: { film: Movie }) => {
  const openFilm = useOpenFilm();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={spokenFilm(film)}
      onPress={() => openFilm(film)}
      style={({ pressed }) => ({
        width,
        gap: spacing.sm,
        opacity: pressed ? 0.75 : 1,
      })}
    >
      <View style={{ borderRadius: radius.sm, overflow: "hidden" }}>
        <FilmImage film={film} kind="poster" titled {...posterSize} />
      </View>
      <View>
        {/* A drawn poster already carries the title. */}
        {!!film.poster_path && (
          <AppText
            variant="label"
            numberOfLines={2}
            maxFontSizeMultiplier={1.4}
          >
            {film.title}
          </AppText>
        )}
        <FilmFacts film={film} />
      </View>
    </Pressable>
  );
};

export default memo(PosterCard);
