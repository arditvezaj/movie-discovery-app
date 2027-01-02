/**
 * Set EXPO_PUBLIC_SAMPLE_FILMS=1 to run with invented films. The app then needs
 * neither a TMDB token nor a network connection.
 */
export const usesSampleFilms = process.env.EXPO_PUBLIC_SAMPLE_FILMS === "1";
