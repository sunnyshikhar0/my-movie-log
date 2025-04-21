import { useState, useEffect } from "react";
const KEY = "9c776d7b";

export function useMovies(query, callback) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    function () {
      callback?.();
      const controller = new AbortController();

      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");

          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${KEY}&s=${encodeURIComponent(
              query,
            )}`,
            { signal: controller.signal },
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

      if (query.length < 3) {
        setMovies([]);
        setError("");
        return;
      }

      const timeoutId = setTimeout(() => {
        fetchMovies();
      }, 300);

      return function () {
        clearTimeout(timeoutId);
        controller.abort();
      };
    },
    [query, callback],
  );

  return { movies, isLoading, error };
}
