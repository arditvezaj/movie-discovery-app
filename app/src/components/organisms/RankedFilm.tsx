import { memo } from "react";
import { Pressable, View } from "react-native";
import { useOpenFilm } from "../../hooks/useOpenFilm";
import { radius, spacing, useTheme } from "../../theme";
import type { Movie } from "../../types/Movie";
import { spokenFilm } from "../../utils/film";
import AppText from "../atoms/AppText";
import FilmFacts from "../atoms/FilmFacts";
import FilmImage from "../atoms/FilmImage";

const RankedFilm = ({ film, rank }: { film: Movie; rank: number }) => {
  const { colors } = useTheme();
  const openFilm = useOpenFilm();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Number ${rank}: ${spokenFilm(film)}`}
      onPress={() => openFilm(film)}
      style={({ pressed }) => ({
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
        backgroundColor: pressed ? colors.sunken : undefined,
      })}
    >
      <AppText
        variant="title"
        maxFontSizeMultiplier={1.2}
        style={{ width: 30 }}
      >
        {rank}
      </AppText>
      <View style={{ borderRadius: radius.sm, overflow: "hidden" }}>
        <FilmImage film={film} kind="poster" width={56} height={84} />
      </View>
      <View style={{ flex: 1, gap: spacing.xs }}>
        <AppText variant="item" numberOfLines={2}>
          {film.title}
        </AppText>
        <FilmFacts film={film} genres={1} />
      </View>
    </Pressable>
  );
};

export default memo(RankedFilm);
