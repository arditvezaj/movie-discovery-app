import { AxiosError, type InternalAxiosRequestConfig } from "axios";
import type { MovieDetails } from "../types/Movie";

/** Invented films in the shape TMDB answers with. See config.ts. */
type Film = [
  title: string,
  overview: string,
  date: string,
  rating: number,
  genres: string,
  runtime: number,
  country: string,
];

const films: Film[] = [
  [
    "The Lanternmaker's Daughter",
    "When the last lantern workshop in a mountain town is about to close, Mira finds a drawer of unfinished designs and sets out to light the whole valley for one night.",
    "2025-11-14",
    7.9,
    "Drama, Family",
    112,
    "XK",
  ],
  [
    "Ferry Number Nine",
    "A night ferry leaves with one passenger too many. By morning the crew has to work out who never bought a ticket, and why nobody will admit it.",
    "2026-02-06",
    7.4,
    "Mystery, Thriller",
    104,
    "NO",
  ],
  [
    "Three Cups of Plum Tea",
    "Two sisters inherit a teahouse and its very stubborn regulars. Neither of them has ever made tea.",
    "2025-08-22",
    7.1,
    "Comedy, Drama",
    98,
    "XK",
  ],
  [
    "Signal from Hollow Peak",
    "A radio technician repairing a mountain station starts receiving weather reports for storms that haven't happened yet.",
    "2026-09-18",
    8.2,
    "Science Fiction, Thriller",
    121,
    "CH",
  ],
  [
    "Goalkeeper on Sundays",
    "A postman agrees to stand in goal for one match. Eleven seasons later, the village still won't let him leave.",
    "2024-05-10",
    7.6,
    "Comedy, Sport",
    95,
    "AL",
  ],
  [
    "The Cartographer's Error",
    "A river drawn in the wrong place turns two quiet villages into neighbouring countries.",
    "2023-10-27",
    8.6,
    "Drama, History",
    134,
    "AT",
  ],
  [
    "Moth Season",
    "Every summer the moths return to the old cinema. This year they bring back a film nobody remembers making.",
    "2026-10-30",
    6.8,
    "Horror, Mystery",
    92,
    "DE",
  ],
  [
    "Apartment 4B Is Listening",
    "A sound engineer moves into a flat with thin walls and begins to record a neighbour who moved out years ago.",
    "2026-11-20",
    7.3,
    "Thriller",
    101,
    "DE",
  ],
  [
    "A Short History of Rain",
    "Four generations of one farming family, told through the days it rained.",
    "2022-09-16",
    8.8,
    "Drama",
    148,
    "XK",
  ],
  [
    "Pocketful of Gravity",
    "A ten-year-old builds a machine that makes things slightly heavier. Her school's basketball team sees a use for it.",
    "2026-12-04",
    7.0,
    "Family, Science Fiction",
    89,
    "CH",
  ],
  [
    "The Quiet Auction",
    "At an auction where no one may speak, a young clerk notices that two bidders are having a conversation.",
    "2026-12-11",
    7.7,
    "Crime, Mystery",
    108,
    "AT",
  ],
  [
    "Nine Bridges North",
    "A delivery driver has one night, nine bridges and a grand piano.",
    "2026-12-18",
    7.5,
    "Adventure, Comedy",
    99,
    "NO",
  ],
  [
    "Salt Orchard",
    "On an island where nothing grows, a retired sailor plants an orchard and waits.",
    "2021-04-09",
    8.5,
    "Drama, Romance",
    117,
    "AL",
  ],
  [
    "The Clockwork Postman",
    "An old wind-up toy delivers a letter eighty years late. This animated film was drawn by hand.",
    "2020-12-18",
    8.4,
    "Animation, Family",
    86,
    "CH",
  ],
  [
    "Harbour Lights, Winter",
    "Two lighthouse keepers on opposite shores keep each other company with nothing but their lamps.",
    "2024-01-19",
    8.3,
    "Drama, Romance",
    109,
    "NO",
  ],
  [
    "Return to Hollow Peak",
    "The station is running again, and this time the reports are about people.",
    "2027-09-17",
    0,
    "Science Fiction, Thriller",
    126,
    "CH",
  ],
  [
    "Glass Mountain Express",
    "A sleeper train, a missing conductor and a route that isn't on any timetable.",
    "2027-02-12",
    0,
    "Adventure, Mystery",
    115,
    "AT",
  ],
  [
    "Everyone at Table Six",
    "One wedding, one badly planned table and seven people who were never meant to meet.",
    "2027-03-05",
    0,
    "Comedy, Romance",
    103,
    "XK",
  ],
  [
    "The Last Projectionist",
    "With a week to go before the cinema closes, its projectionist plans one final screening for a town that stopped coming.",
    "2027-04-23",
    0,
    "Drama",
    111,
    "AL",
  ],
  [
    "Orbit for Beginners",
    "A flight instructor with a fear of heights is picked to train the first amateur crew in space.",
    "2027-06-11",
    0,
    "Comedy, Science Fiction",
    106,
    "DE",
  ],
];

const countries: Record<string, string> = {
  AL: "Albania",
  AT: "Austria",
  CH: "Switzerland",
  DE: "Germany",
  NO: "Norway",
  XK: "Kosovo",
};

const details: MovieDetails[] = films.map(
  (
    [title, overview, release_date, vote_average, genres, runtime, country],
    index,
  ) => ({
    id: index + 1,
    title,
    overview,
    release_date,
    vote_average,
    runtime,
    genres: genres.split(", ").map((name, id) => ({ id, name })),
    origin_country: [country],
    production_countries: [{ iso_3166_1: country, name: countries[country] }],
  }),
);

const lists: Record<string, number[]> = {
  popular: [4, 1, 11, 2, 12, 5, 3, 8],
  now_playing: [12, 11, 10, 8, 7, 4],
  top_rated: [9, 6, 13, 14, 15, 4, 1, 11],
  upcoming: [17, 18, 19, 20, 16],
};

function sampleAnswer(path: string) {
  if (lists[path]) return { results: lists[path].map((id) => details[id - 1]) };
  return details.find((film) => String(film.id) === path);
}

export async function sampleAdapter(config: InternalAxiosRequestConfig) {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const data = sampleAnswer(config.url ?? "");
  if (!data) throw new AxiosError("No such sample film", "404", config);
  return { data, status: 200, statusText: "OK", headers: {}, config };
}
