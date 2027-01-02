import {
  Linking,
  RefreshControl,
  ScrollView,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useMovieDetails } from "../api/movies";
import { useIsOnline } from "../hooks/useIsOnline";
import { useRefresh } from "../hooks/useRefresh";
import { usePastPicture } from "../hooks/usePastPicture";
import { maxContentWidth, spacing, useTheme } from "../theme";
import type { RootStackScreenProps } from "../types/RootStackTypes";
import { explainError } from "../utils/errors";
import {
  countriesOf,
  durationOf,
  genresOf,
  ratingOf,
  releaseOf,
  websiteOf,
} from "../utils/film";

import AppText from "../components/atoms/AppText";
import BackButton from "../components/atoms/BackButton";
import Button from "../components/atoms/Button";
import FilmImage from "../components/atoms/FilmImage";
import { drawnInksOf } from "../components/atoms/PosterArt";
import { Bone, SkeletonGroup } from "../components/atoms/Skeleton";
import Notice from "../components/molecules/Notice";
import PictureBar, {
  pictureBarHeight,
} from "../components/molecules/PictureBar";
import StateMessage from "../components/molecules/StateMessage";

const MovieDetailsScreen = ({
  route,
}: RootStackScreenProps<"MovieDetails">) => {
  const { id, title } = route.params;
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const isOnline = useIsOnline();

  const { film, isComplete, error, refetch } = useMovieDetails(id);

  const pictureHeight = Math.round(
    Math.min(window.width * 0.9, window.height * 0.5) + insets.top / 2,
  );
  const { isPast, onScroll } = usePastPicture(
    pictureHeight - insets.top - pictureBarHeight,
  );

  const { isRefreshing, refresh } = useRefresh(refetch);

  const problem = explainError(error);
  const website = film && websiteOf(film);
  const rating = film && ratingOf(film);
  const facts = film
    ? [
        {
          label: "Rating",
          value: rating ? `${rating} out of 10` : "Not rated yet",
        },
        {
          label: "Release date",
          value: releaseOf(film)?.full ?? "Not announced",
        },
        { label: "Duration", value: durationOf(film) },
        { label: "Genres", value: genresOf(film).join(", ") },
        { label: "Country", value: countriesOf(film) },
      ].filter((fact) => fact.value)
    : [];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xxl }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.text}
            colors={[colors.text]}
            progressBackgroundColor={colors.surface}
            progressViewOffset={insets.top + pictureBarHeight}
          />
        }
      >
        {film && (
          <FilmImage
            film={film}
            kind="still"
            width={window.width}
            height={pictureHeight}
          />
        )}

        <View
          style={{
            width: "100%",
            maxWidth: maxContentWidth,
            alignSelf: "center",
            gap: spacing.lg,
            marginTop: film ? spacing.lg : insets.top + pictureBarHeight,
          }}
        >
          <AppText
            variant="title"
            accessibilityRole="header"
            style={{ paddingHorizontal: spacing.lg }}
          >
            {film?.title ?? title}
          </AppText>

          {film && (
            <AppText style={{ paddingHorizontal: spacing.lg }}>
              {film.overview || "TMDB has no description for this film yet."}
            </AppText>
          )}

          {!isComplete && !isOnline ? (
            film ? (
              <Notice text="You're offline. The rest of the details load once you're connected." />
            ) : (
              <StateMessage
                title="You're offline"
                body="This film isn't saved on this device yet. It loads as soon as you're connected."
              />
            )
          ) : error && !film ? (
            <StateMessage
              {...problem}
              action={{ title: "Try again", onPress: refresh }}
            />
          ) : error ? (
            <Notice
              text={
                isComplete
                  ? "The details couldn't be updated."
                  : `${problem.title}. ${problem.body}`
              }
              onRetry={refresh}
            />
          ) : null}

          {website && (
            <View style={{ paddingHorizontal: spacing.lg }}>
              <Button
                role="link"
                title={`Visit ${website.host}`}
                icon="open-outline"
                onPress={() => Linking.openURL(website.url)}
              />
            </View>
          )}

          {facts.length > 0 && (
            <View style={{ paddingHorizontal: spacing.lg }}>
              {facts.map(({ label, value }) => (
                <View
                  key={label}
                  accessible
                  style={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    columnGap: spacing.md,
                    paddingVertical: spacing.md,
                    borderTopWidth: 1,
                    borderTopColor: colors.line,
                  }}
                >
                  <AppText variant="small" color="muted" style={{ width: 104 }}>
                    {label}
                  </AppText>
                  <AppText
                    variant="label"
                    style={{ flexGrow: 1, flexShrink: 1, flexBasis: 140 }}
                  >
                    {value}
                  </AppText>
                </View>
              ))}
            </View>
          )}

          {!isComplete && !error && isOnline && (
            <SkeletonGroup
              style={{ paddingHorizontal: spacing.lg, gap: spacing.lg }}
            >
              <Bone style={{ height: 18, width: "60%" }} />
              <Bone style={{ height: 18, width: "50%" }} />
            </SkeletonGroup>
          )}
        </View>
      </ScrollView>

      <PictureBar
        title={film?.title ?? title}
        solid={isPast || !film}
        inks={drawnInksOf(film)}
        left={<BackButton />}
      />
    </View>
  );
};

export default MovieDetailsScreen;
