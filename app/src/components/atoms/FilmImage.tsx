import { useEffect, useState } from "react";
import { View } from "react-native";
import { Image } from "expo-image";

import { imageUrl } from "../../api/movies";
import { useIsOnline } from "../../hooks/useIsOnline";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import type { Movie } from "../../types/Movie";
import PosterArt, { inksOf } from "./PosterArt";

type Props = {
  film: Movie;
  kind: "poster" | "still";
  width: number;
  height: number;
  /** Prints the title when a drawn poster stands in for the picture. */
  titled?: boolean;
};

/** The film's picture, or a drawn poster when TMDB has none or it can't be loaded. */
const FilmImage = ({ film, kind, width, height, titled }: Props) => {
  const reducedMotion = useReducedMotion();
  const [failedPath, setFailedPath] = useState<string>();

  // A picture that failed without a connection gets another try once there is one.
  const isOnline = useIsOnline();
  useEffect(() => {
    if (isOnline) setFailedPath(undefined);
  }, [isOnline]);

  const path =
    kind === "poster"
      ? film.poster_path
      : (film.backdrop_path ?? film.poster_path);

  if (!path || path === failedPath)
    return (
      <PosterArt film={film} width={width} height={height} titled={titled} />
    );

  return (
    <View style={{ width, height, backgroundColor: inksOf(film).paper }}>
      <Image
        source={imageUrl(
          path,
          kind === "poster" ? 342 : width > 300 ? 1280 : 780,
        )}
        style={{ width, height }}
        contentFit="cover"
        contentPosition={
          kind === "still" && !film.backdrop_path ? "top" : "center"
        }
        transition={reducedMotion ? 0 : 200}
        recyclingKey={path}
        accessible={false}
        onError={() => setFailedPath(path)}
      />
    </View>
  );
};

export default FilmImage;
