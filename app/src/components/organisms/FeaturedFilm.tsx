import { Pressable, View } from "react-native";
import { useOpenFilm } from "../../hooks/useOpenFilm";
import { radius, spacing, useTheme } from "../../theme";
import type { Movie } from "../../types/Movie";
import { spokenFilm } from "../../utils/film";
import AppText from "../atoms/AppText";
import FilmFacts from "../atoms/FilmFacts";
import FilmImage from "../atoms/FilmImage";

type Props = { film: Movie; width: number; height: number };

/** The first popular film, over the full width of the screen. */
const FeaturedFilm = ({ film, width, height }: Props) => {
  const { colors } = useTheme();
  const openFilm = useOpenFilm();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Featured film: ${spokenFilm(film)}`}
      accessibilityHint="Opens the film"
      onPress={() => openFilm(film)}
    >
      {({ pressed }) => (
        <>
          <FilmImage film={film} kind="still" width={width} height={height} />
          <View
            style={{
              paddingTop: spacing.lg,
              paddingHorizontal: spacing.lg,
              gap: spacing.md,
            }}
          >
            <AppText variant="hero" numberOfLines={3}>
              {film.title}
            </AppText>
            <FilmFacts film={film} genres={2} />
            {!!film.overview && (
              <AppText
                color="muted"
                numberOfLines={2}
                style={{ maxWidth: 560 }}
              >
                {film.overview}
              </AppText>
            )}
            <View
              style={{
                minHeight: 48,
                alignSelf: "flex-start",
                justifyContent: "center",
                paddingHorizontal: spacing.lg,
                borderRadius: radius.md,
                backgroundColor: colors.accent,
                opacity: pressed ? 0.75 : 1,
              }}
            >
              <AppText variant="label" color="onAccent">
                About this film
              </AppText>
            </View>
          </View>
        </>
      )}
    </Pressable>
  );
};

export default FeaturedFilm;
