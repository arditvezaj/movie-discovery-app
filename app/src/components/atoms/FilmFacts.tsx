import { View } from "react-native";
import { spacing, useTheme } from "../../theme";
import type { Movie } from "../../types/Movie";
import { genresOf, ratingOf, releaseOf } from "../../utils/film";
import AppText from "./AppText";
import Icon from "./Icon";

type Props = { film: Movie; showYear?: boolean; genres?: number };

/** One line with the rating, the year and the first genres, leaving out what TMDB doesn't know. */
const FilmFacts = ({ film, showYear = true, genres = 0 }: Props) => {
  const { colors } = useTheme();
  const rating = ratingOf(film);
  const year = showYear && releaseOf(film)?.year;
  const genreText = genresOf(film).slice(0, genres).join(", ");

  return (
    <View
      style={{ flexDirection: "row", flexWrap: "wrap", columnGap: spacing.md }}
    >
      {rating && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.xs,
          }}
        >
          <Icon name="star" size={14} color={colors.star} />
          <AppText variant="small" style={{ fontVariant: ["tabular-nums"] }}>
            {rating}
          </AppText>
        </View>
      )}
      {year && (
        <AppText variant="small" color="muted">
          {year}
        </AppText>
      )}
      {!!genreText && (
        <AppText variant="small" color="muted">
          {genreText}
        </AppText>
      )}
    </View>
  );
};

export default FilmFacts;
