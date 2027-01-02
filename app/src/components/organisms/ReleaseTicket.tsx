import { memo } from "react";
import { Pressable, View } from "react-native";
import { useOpenFilm } from "../../hooks/useOpenFilm";
import { spacing, ticketInks, ticketText, useTheme } from "../../theme";
import type { Movie } from "../../types/Movie";
import { genresOf, releaseOf } from "../../utils/film";
import AppText from "../atoms/AppText";

const stub = 84;
const notch = 18;
export const ticketSize = { width: 292, height: 128 };

/** An admission ticket: the release date on the stub, the film on the rest. */
const ReleaseTicket = ({ film, index }: { film: Movie; index: number }) => {
  const { colors } = useTheme();
  const openFilm = useOpenFilm();
  const release = releaseOf(film);
  const ink = { color: ticketText };
  const hole = {
    position: "absolute",
    left: stub - notch / 2,
    width: notch,
    height: notch,
    borderRadius: notch / 2,
    backgroundColor: colors.background,
  } as const;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${film.title}, ${release ? `from ${release.full}` : "no date yet"}`}
      onPress={() => openFilm(film)}
      style={({ pressed }) => ({
        width: ticketSize.width,
        minHeight: ticketSize.height,
        flexDirection: "row",
        backgroundColor: ticketInks[index % ticketInks.length],
        opacity: pressed ? 0.75 : 1,
      })}
    >
      <View
        style={{ width: stub, alignItems: "center", justifyContent: "center" }}
      >
        {release ? (
          <>
            <AppText variant="title" maxFontSizeMultiplier={1.2} style={ink}>
              {release.day}
            </AppText>
            <AppText variant="small" maxFontSizeMultiplier={1.3} style={ink}>
              {release.month} {release.year}
            </AppText>
          </>
        ) : (
          <AppText
            variant="small"
            maxFontSizeMultiplier={1.3}
            style={[ink, { textAlign: "center" }]}
          >
            No date yet
          </AppText>
        )}
      </View>
      <View
        style={{
          flex: 1,
          marginVertical: notch / 2 + 3,
          paddingHorizontal: spacing.md + 4,
          justifyContent: "center",
          gap: spacing.xs,
        }}
      >
        <AppText
          variant="item"
          numberOfLines={3}
          maxFontSizeMultiplier={1.5}
          style={ink}
        >
          {film.title}
        </AppText>
        <AppText
          variant="small"
          numberOfLines={1}
          maxFontSizeMultiplier={1.5}
          style={ink}
        >
          {genresOf(film).slice(0, 2).join(", ")}
        </AppText>
      </View>
      {/* The perforation: small holes between two notches. */}
      <View
        style={{
          position: "absolute",
          left: stub - 1,
          top: notch / 2 + 4,
          bottom: notch / 2 + 4,
          justifyContent: "space-between",
        }}
      >
        {Array.from({ length: 12 }, (_, dot) => (
          <View
            key={dot}
            style={{
              width: 3,
              height: 3,
              borderRadius: 2,
              backgroundColor: colors.background,
            }}
          />
        ))}
      </View>
      <View style={[hole, { top: -notch / 2 }]} />
      <View style={[hole, { bottom: -notch / 2 }]} />
    </Pressable>
  );
};

export default memo(ReleaseTicket);
