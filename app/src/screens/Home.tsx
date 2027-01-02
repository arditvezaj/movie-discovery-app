import { useCallback } from "react";
import {
  RefreshControl,
  ScrollView,
  View,
  useWindowDimensions,
} from "react-native";
import { useIsRestoring, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useMovies } from "../api/movies";
import { useIsOnline } from "../hooks/useIsOnline";
import { useRefresh } from "../hooks/useRefresh";
import { usePastPicture } from "../hooks/usePastPicture";
import { setCategory } from "../redux/modules/category/slice";
import { maxContentWidth, spacing, useTheme } from "../theme";
import type { Movie } from "../types/Movie";
import type { RootStackScreenProps } from "../types/RootStackTypes";
import { explainError } from "../utils/errors";

import IconButton from "../components/atoms/IconButton";
import { drawnInksOf } from "../components/atoms/PosterArt";
import { Bone, SkeletonGroup } from "../components/atoms/Skeleton";
import Attribution from "../components/molecules/Attribution";
import Notice from "../components/molecules/Notice";
import PictureBar, {
  pictureBarHeight,
} from "../components/molecules/PictureBar";
import StateMessage from "../components/molecules/StateMessage";
import FeaturedFilm from "../components/organisms/FeaturedFilm";
import FilmSection from "../components/organisms/FilmSection";
import PosterCard, { posterSize } from "../components/organisms/PosterCard";
import RankedFilm from "../components/organisms/RankedFilm";
import ReleaseTicket, {
  ticketSize,
} from "../components/organisms/ReleaseTicket";
import StillCard, { stillSize } from "../components/organisms/StillCard";

const withoutFeatured = (films: Movie[]) => films.slice(1);
const bestFive = (films: Movie[]) => films.slice(0, 5);
const soonestFirst = (films: Movie[]) =>
  [...films].sort((a, b) =>
    (a.release_date || "9999").localeCompare(b.release_date || "9999"),
  );

const HomeScreen = ({ navigation }: RootStackScreenProps<"Home">) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const window = useWindowDimensions();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const isRestoring = useIsRestoring();
  const isOnline = useIsOnline();

  const popular = useMovies("popular");
  const featured = popular.data?.[0];

  const pictureHeight = Math.round(
    Math.min(window.width, window.height * 0.46) + insets.top / 2,
  );
  const { isPast, onScroll } = usePastPicture(
    pictureHeight - insets.top - pictureBarHeight,
  );

  const reload = useCallback(
    () => queryClient.refetchQueries({ queryKey: ["movies"], type: "active" }),
    [queryClient],
  );
  const { isRefreshing, refresh } = useRefresh(reload);

  const openSearch = () => {
    dispatch(setCategory("popular"));
    navigation.navigate("Category", { focusSearch: true });
  };

  const isBlocked = !featured && !isRestoring && (!isOnline || !!popular.error);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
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
        {isBlocked ? (
          <View style={{ paddingTop: insets.top + pictureBarHeight }}>
            {isOnline ? (
              <StateMessage
                {...explainError(popular.error)}
                action={{ title: "Try again", onPress: refresh }}
              />
            ) : (
              <StateMessage
                title="You're offline"
                body="Films you have opened before stay on this device. Connect once to load the first ones."
              />
            )}
          </View>
        ) : (
          <View style={{ gap: spacing.xl }}>
            {featured ? (
              <FeaturedFilm
                film={featured}
                width={window.width}
                height={pictureHeight}
              />
            ) : popular.data ? (
              <View style={{ height: insets.top + pictureBarHeight }} />
            ) : (
              <SkeletonGroup style={{ gap: spacing.md }}>
                <Bone style={{ height: pictureHeight, borderRadius: 0 }} />
                <Bone
                  style={{ height: 48, width: "70%", marginLeft: spacing.lg }}
                />
                <Bone
                  style={{ height: 20, width: "45%", marginLeft: spacing.lg }}
                />
              </SkeletonGroup>
            )}

            {!isOnline ? (
              <Notice text="You're offline. These are the films saved on this device." />
            ) : (
              popular.isRefetchError && (
                <Notice
                  text="The films couldn't be updated."
                  onRetry={refresh}
                />
              )
            )}

            {/* A single popular film is already at the top. */}
            {popular.data?.length !== 1 && (
              <FilmSection
                path="popular"
                select={withoutFeatured}
                renderFilm={(film) => <PosterCard film={film} />}
                boneStyle={posterSize}
              />
            )}
            <FilmSection
              path="now_playing"
              renderFilm={(film) => <StillCard film={film} />}
              boneStyle={stillSize}
            />
            <View style={{ width: "100%", maxWidth: maxContentWidth }}>
              <FilmSection
                vertical
                path="top_rated"
                select={bestFive}
                renderFilm={(film, index) => (
                  <RankedFilm key={film.id} film={film} rank={index + 1} />
                )}
                boneStyle={{ height: 84 }}
              />
            </View>
            <FilmSection
              path="upcoming"
              select={soonestFirst}
              renderFilm={(film, index) => (
                <ReleaseTicket film={film} index={index} />
              )}
              boneStyle={ticketSize}
            />
            <Attribution />
          </View>
        )}
      </ScrollView>

      <PictureBar
        title="Movie Discovery"
        titleOnPicture
        inks={drawnInksOf(featured)}
        solid={isPast || !featured}
        right={
          <IconButton icon="search" label="Search films" onPress={openSearch} />
        }
      />
    </View>
  );
};

export default HomeScreen;
