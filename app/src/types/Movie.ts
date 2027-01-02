type Genre = { id: number; name: string };

/** A film as TMDB lists it. Pictures, dates and ratings can be missing. */
export type Movie = {
  id: number;
  title: string;
  overview?: string;
  release_date?: string;
  vote_average?: number;
  poster_path?: string | null;
  backdrop_path?: string | null;
  genre_ids?: number[];
  genres?: Genre[];
};

export type MovieDetails = Movie & {
  runtime?: number | null;
  homepage?: string | null;
  origin_country?: string[];
  production_countries?: { iso_3166_1: string; name: string }[];
};
