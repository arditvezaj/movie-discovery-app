import { useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "./axios";
import type { CategoryPath } from "../constants/categories";
import type { Movie, MovieDetails } from "../types/Movie";

export function useMovies(path: CategoryPath) {
  return useQuery({
    queryKey: ["movies", path],
    queryFn: async ({ signal }) => {
      const { data } = await axiosInstance.get<{ results: Movie[] }>(path, {
        signal,
      });
      return data.results;
    },
  });
}

export function useMovieDetails(id: number) {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ["movieDetails", id],
    queryFn: async ({ signal }) => {
      const { data } = await axiosInstance.get<MovieDetails>(`${id}`, {
        signal,
      });
      return data;
    },
  });

  // The list already knows the title, text and picture, so the screen opens with them
  // and keeps them when the details can't be loaded.
  const film: MovieDetails | undefined =
    query.data ??
    queryClient
      .getQueriesData<Movie[]>({ queryKey: ["movies"] })
      .flatMap(([, films]) => films ?? [])
      .find((listed) => listed.id === id);

  return {
    film,
    isComplete: !!query.data,
    error: query.error,
    refetch: query.refetch,
  };
}

/** TMDB serves pictures from its own address, in fixed widths. */
export const imageUrl = (path: string, width: 342 | 780 | 1280) =>
  `https://image.tmdb.org/t/p/w${width}${path}`;
