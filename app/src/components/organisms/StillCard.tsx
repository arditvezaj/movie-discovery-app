import { memo } from "react";
import { Pressable, View } from "react-native";
import { useOpenFilm } from "../../hooks/useOpenFilm";
import { radius, spacing } from "../../theme";
import type { Movie } from "../../types/Movie";
import { spokenFilm } from "../../utils/film";
import AppText from "../atoms/AppText";
import FilmFacts from "../atoms/FilmFacts";
import FilmImage from "../atoms/FilmImage";

const width = 264;
export const stillSize = { width, height: 149 };

/** A wide picture, the way a film looks on the screen. */
const StillCard = ({ film }: { film: Movie }) => {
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
      <View style={{ borderRadius: radius.md, overflow: "hidden" }}>
        <FilmImage film={film} kind="still" {...stillSize} />
      </View>
      <View style={{ gap: spacing.xs }}>
        <AppText variant="item" numberOfLines={2}>
          {film.title}
        </AppText>
        <FilmFacts film={film} showYear={false} genres={2} />
      </View>
    </Pressable>
  );
};

export default memo(StillCard);
