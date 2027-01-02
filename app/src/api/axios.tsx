import axios from "axios";
import { usesSampleFilms } from "../config";
import { sampleAdapter } from "./sampleFilms";

export const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3/movie/",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_TMDB_TOKEN}`,
  },
  ...(usesSampleFilms && { adapter: sampleAdapter }),
});
