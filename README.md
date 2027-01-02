# MovieDiscoveryApp

[![CI](https://github.com/arditvezaj/movie-discovery-app/actions/workflows/ci.yml/badge.svg)](https://github.com/arditvezaj/movie-discovery-app/actions/workflows/ci.yml)

Overview
- This is a React Native application for finding films. It uses React Query for API data fetching with caching strategies, alongside Redux for client-side global state. Caching in React Query is persisted using PersistQueryClientProvider, allowing for efficient data retrieval and management.

| Home | Upcoming | Film list | Details |
| --- | --- | --- | --- |
| <img src="docs/screenshots/home-light.png" width="200" alt="Home with the featured film, light mode"> | <img src="docs/screenshots/home-tickets-dark.png" width="200" alt="Top rated films and upcoming releases as tickets, dark mode"> | <img src="docs/screenshots/list-light.png" width="200" alt="The Popular list with search, light mode"> | <img src="docs/screenshots/details-dark.png" width="200" alt="Details of a film, dark mode"> |

The screenshots show the invented sample films.

Features:
- Home with a featured film and the Popular, Now playing, Top rated and Upcoming lists
- Full lists with search, and details with rating, release date, duration, genres, country and website
- Drawn posters for films without a picture, with a shape that follows the genre
- Light and dark mode, large text, reduced motion and screen reader labels
- Loading, empty, error and offline states, with saved films while offline
- React Navigation for app routing
- React Query for API data fetching
- Redux for client-side state management (the selected category)
- Caching Strategy using PersistQueryClientProvider to persist cached queries across app sessions


Setup Instructions
1. Clone the repository
   git clone <repository-url>
   cd <repository-directory>

2. Install dependencies
   npm install

3. Add your TMDB token
   cp .env.example .env
   Then paste your own API Read Access Token from https://www.themoviedb.org/settings/api

4. Running app
   npx expo start

Without a token, the app runs with invented films and needs no connection:
   EXPO_PUBLIC_SAMPLE_FILMS=1 npx expo start

Web version, written to dist/:
   npx expo export -p web

   
Brief Explanation of Caching Strategy:
React Query + Redux + PersistQueryClientProvider
- This app implements a caching strategy to persist server-side data across sessions, improving the user experience by minimizing unnecessary network requests. Here’s a breakdown of the caching setup:

React Query: 
- React Query is used for fetching, caching, and synchronizing server-side data.
- It caches API responses and efficiently updates the UI based on this cached data, reducing the need for repetitive requests.
- Stale-While-Revalidate strategy is used, meaning cached data is immediately shown while a request to the server is initiated in the background to revalidate and refresh the data.


Persisting Cache with PersistQueryClientProvider
- PersistQueryClientProvider from @tanstack/react-query-persist-client is used to persist cached queries between app sessions.
- This ensures that data is available even when the app is closed or restarted, without the need for refetching.
- The persistence layer is configured using AsyncStorage for React Native.

Attribution:
- This app uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.
