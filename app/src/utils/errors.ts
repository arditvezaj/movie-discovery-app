import { isAxiosError } from "axios";

/** Says what went wrong and what helps, in words for the person using the app. */
export function explainError(error: unknown) {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  if (status === 401 || status === 403)
    return {
      title: "TMDB refused the token",
      body: "Check EXPO_PUBLIC_TMDB_TOKEN in your .env file, then start the app again.",
    };
  if (status === 404)
    return {
      title: "This film is gone",
      body: "TMDB no longer has it. Go back and pick another one.",
    };
  if (status === 429)
    return {
      title: "Too many requests",
      body: "TMDB asks for a short break. Try again in a minute.",
    };
  if (status)
    return {
      title: "TMDB has a problem",
      body: "The films couldn't be loaded. Try again in a moment.",
    };
  return {
    title: "Can't reach TMDB",
    body: "Check your connection and try again.",
  };
}
