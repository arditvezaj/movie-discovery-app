import { useCallback, useMemo, useState } from "react";
import { FlatList, RefreshControl, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useIsRestoring } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useMovies } from "../api/movies";
import { categoryName } from "../constants/categories";
import useDebounce from "../hooks/useDebounce";
import { useIsOnline } from "../hooks/useIsOnline";
import { selectCategory } from "../redux/modules/category/slice";
import { maxContentWidth, spacing, useTheme } from "../theme";
import type { Movie } from "../types/Movie";
import type { RootStackScreenProps } from "../types/RootStackTypes";
import { explainError } from "../utils/errors";

import AppText from "../components/atoms/AppText";
import BackButton from "../components/atoms/BackButton";
import { Bone, SkeletonGroup } from "../components/atoms/Skeleton";
import CategoryTabs from "../components/molecules/CategoryTabs";
import Notice from "../components/molecules/Notice";
import SearchInput from "../components/molecules/SearchInput";
import StateMessage from "../components/molecules/StateMessage";
import MovieItem, { itemPoster } from "../components/organisms/MovieItem";

const renderItem = ({ item }: { item: Movie }) => <MovieItem film={item} />;

const CategoryScreen = ({ route }: RootStackScreenProps<"Category">) => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const isOnline = useIsOnline();
  const isRestoring = useIsRestoring();
  const category = useSelector(selectCategory);
  const name = categoryName(category);

  const [search, setSearch] = useState("");
  const query = useDebounce(search, 300).trim().toLowerCase();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { data, error, isRefetchError, refetch } = useMovies(category);

  const films = useMemo(
    () => data?.filter((film) => film.title.toLowerCase().includes(query)),
    [data, query],
  );

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  }, [refetch]);

  const empty = !data ? (
    error && isOnline ? (
      <StateMessage
        {...explainError(error)}
        action={{ title: "Try again", onPress: refresh }}
      />
    ) : !isOnline && !isRestoring ? (
      <StateMessage
        title="You're offline"
        body={`${name} isn't saved on this device yet. It loads as soon as you're connected.`}
      />
    ) : (
      <SkeletonGroup>
        {[0, 1, 2, 3, 4].map((key) => (
          <View
            key={key}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: spacing.lg - spacing.xs,
              paddingHorizontal: spacing.lg,
              paddingVertical: spacing.md,
            }}
          >
            <Bone style={itemPoster} />
            <View style={{ flex: 1, gap: spacing.sm }}>
              <Bone style={{ height: 22, width: "75%" }} />
              <Bone style={{ height: 16, width: "40%" }} />
              <Bone style={{ height: 16 }} />
            </View>
          </View>
        ))}
      </SkeletonGroup>
    )
  ) : query ? (
    <StateMessage
      picture={false}
      title="No match"
      body={`No film in ${name} has “${search.trim()}” in its title. Try another word or another list.`}
      action={{ title: "Clear search", onPress: () => setSearch("") }}
    />
  ) : (
    <StateMessage
      title="Nothing here yet"
      body={`TMDB lists no films in ${name} right now.`}
      action={{ title: "Try again", onPress: refresh }}
    />
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top,
      }}
    >
      <StatusBar style="auto" />
      <View
        style={{
          width: "100%",
          maxWidth: maxContentWidth,
          alignSelf: "center",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: spacing.xs,
            paddingLeft: spacing.sm,
            paddingRight: spacing.lg,
            paddingVertical: spacing.xs,
          }}
        >
          <BackButton />
          <AppText
            variant="title"
            accessibilityRole="header"
            numberOfLines={1}
            adjustsFontSizeToFit
            style={{ flex: 1 }}
          >
            {name}
          </AppText>
        </View>
        <CategoryTabs />
        <View
          style={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}
        >
          <SearchInput
            text={search}
            setText={setSearch}
            placeholder={`Search in ${name}`}
            autoFocus={route.params?.focusSearch}
          />
        </View>
      </View>
      <FlatList
        // A new list starts at the top again.
        key={category}
        data={films ?? []}
        renderItem={renderItem}
        keyExtractor={(film) => String(film.id)}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{
          width: "100%",
          maxWidth: maxContentWidth,
          alignSelf: "center",
          paddingBottom: insets.bottom + spacing.xl,
        }}
        ListHeaderComponent={
          data && !isOnline ? (
            <Notice text="You're offline. This list is the one saved on this device." />
          ) : data && isRefetchError ? (
            <Notice text="This list couldn't be updated." onRetry={refresh} />
          ) : null
        }
        ListEmptyComponent={empty}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.text}
            colors={[colors.text]}
            progressBackgroundColor={colors.surface}
          />
        }
      />
    </View>
  );
};

export default CategoryScreen;
