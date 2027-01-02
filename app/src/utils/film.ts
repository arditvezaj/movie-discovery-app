import type { Movie, MovieDetails } from "../types/Movie";

/** TMDB's fixed genre numbers. Lists carry only these, without the names. */
const genreNames: Record<number, string> = {
  12: "Adventure",
  14: "Fantasy",
  16: "Animation",
  18: "Drama",
  27: "Horror",
  28: "Action",
  35: "Comedy",
  36: "History",
  37: "Western",
  53: "Thriller",
  80: "Crime",
  99: "Documentary",
  878: "Science Fiction",
  9648: "Mystery",
  10402: "Music",
  10749: "Romance",
  10751: "Family",
  10752: "War",
  10770: "TV Movie",
};

export const genresOf = (film: Movie): string[] =>
  film.genres?.map((genre) => genre.name) ??
  film.genre_ids?.flatMap((id) => genreNames[id] ?? []) ??
  [];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Reads "2026-09-18" without a time zone, which could move it to the day before. */
export function releaseOf(film: Movie) {
  const [year, month, day] = (film.release_date ?? "").split("-").map(Number);
  if (!year || !month || !day) return undefined;
  const name = months[month - 1];
  return {
    year: String(year),
    day: String(day),
    month: name.slice(0, 3),
    full: `${day} ${name} ${year}`,
  };
}

/** TMDB sends 0 for a film nobody has rated yet. */
export const ratingOf = (film: Movie) =>
  film.vote_average ? film.vote_average.toFixed(1) : undefined;

export function durationOf({ runtime }: MovieDetails) {
  if (!runtime) return undefined;
  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;
  return [hours && `${hours} h`, minutes && `${minutes} min`]
    .filter(Boolean)
    .join(" ");
}

export const countriesOf = (film: MovieDetails) =>
  film.origin_country
    ?.map(
      (code) =>
        film.production_countries?.find(
          (country) => country.iso_3166_1 === code,
        )?.name ?? code,
    )
    .join(", ");

export function websiteOf({ homepage }: MovieDetails) {
  const host = homepage?.match(/^https?:\/\/(?:www\.)?([^/?#]+)/i)?.[1];
  return homepage && host ? { url: homepage, host } : undefined;
}

/** What a screen reader says for a film that can be opened. */
export const spokenFilm = (film: Movie) => {
  const rating = ratingOf(film);
  return [
    film.title,
    releaseOf(film)?.year,
    rating && `rated ${rating} out of 10`,
  ]
    .filter(Boolean)
    .join(", ");
};
