import { ReactNode } from "react";
import { FlatList, View, ViewStyle } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useIsRestoring } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useMovies } from "../../api/movies";
import { CategoryPath, categoryName } from "../../constants/categories";
import { useIsOnline } from "../../hooks/useIsOnline";
import { setCategory } from "../../redux/modules/category/slice";
import { spacing } from "../../theme";
import type { Movie } from "../../types/Movie";
import type { RootStackNavigationProp } from "../../types/RootStackTypes";
import { Bone, SkeletonGroup } from "../atoms/Skeleton";
import SectionHeader from "../molecules/SectionHeader";
import Notice from "../molecules/Notice";

type Props = {
  path: CategoryPath;
  renderFilm: (film: Movie, index: number) => ReactNode;
  /** Chooses and orders the films this section shows. */
  select?: (films: Movie[]) => Movie[];
  /** One film below the other instead of a row that scrolls sideways. */
  vertical?: boolean;
  boneStyle: ViewStyle;
};

/** One category on the home screen. It loads, fails and retries without the others. */
const FilmSection = ({
  path,
  renderFilm,
  select,
  vertical,
  boneStyle,
}: Props) => {
  const navigation = useNavigation<RootStackNavigationProp>();
  const dispatch = useDispatch();
  const isOnline = useIsOnline();
  const isRestoring = useIsRestoring();
  const { data, error, refetch } = useMovies(path);

  const films = data && (select ? select(data) : data);
  const name = categoryName(path);

  return (
    <View style={{ gap: spacing.sm }}>
      <SectionHeader
        title={name}
        onSeeAll={() => {
          dispatch(setCategory(path));
          navigation.navigate("Category");
        }}
      />
      {films?.length === 0 ? (
        <Notice text={`No films in ${name} right now.`} onRetry={refetch} />
      ) : films && vertical ? (
        <View>{films.map(renderFilm)}</View>
      ) : films ? (
        <FlatList
          horizontal
          data={films}
          keyExtractor={(film) => String(film.id)}
          renderItem={({ item, index }) => <>{renderFilm(item, index)}</>}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: spacing.md,
            paddingHorizontal: spacing.lg,
          }}
          initialNumToRender={4}
        />
      ) : error && isOnline ? (
        <Notice text={`${name} couldn't be loaded.`} onRetry={refetch} />
      ) : !isOnline && !isRestoring ? (
        <Notice text={`${name} isn't saved on this device yet.`} />
      ) : (
        <SkeletonGroup
          style={{
            flexDirection: vertical ? "column" : "row",
            gap: spacing.md,
            paddingHorizontal: spacing.lg,
            overflow: "hidden",
          }}
        >
          {[0, 1, 2, 3].map((key) => (
            <Bone key={key} style={boneStyle} />
          ))}
        </SkeletonGroup>
      )}
    </View>
  );
};

export default FilmSection;
