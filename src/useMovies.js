import { useState, useEffect } from "react";

const API_KEY = process.env.REACT_APP_OMDB_API_KEY;

export function useMovies(query, callback) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Effect to fetch movies based on the query
  useEffect(
    function () {
      callback?.();
      const controller = new AbortController();

      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");

          // Fetch movies from the OMDB API
          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(
              query,
            )}`,
            { signal: controller.signal }, // pass the signal to abort the request
          );

          if (!res.ok)
            throw new Error("Something went wrong while fetching the movies.");

          const data = await res.json();
          if (data.Response === "False") throw new Error("Movie not found");

          setMovies(data.Search);
        } catch (err) {
          if (err.name !== "AbortError") {
            setError(err.message);
          }
        } finally {
          setIsLoading(false);
        }
      }

      // If the query is less than 3 characters, reset movies and error
      if (query.length < 3) {
        setMovies([]);
        setError("");
        return;
      }

      // Set a timeout to fetch movies after 300ms
      const timeoutId = setTimeout(() => {
        fetchMovies();
      }, 300);

      // Cleanup function to clear the timeout and abort the fetch request
      return function () {
        clearTimeout(timeoutId);
        controller.abort();
      };
    },
    [query, callback],
  );

  return { movies, isLoading, error };
}
