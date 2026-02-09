const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const fetcher = async (endpoint) => {
  const separator = endpoint.includes("?") ? "&" : "?";

  const res = await fetch(
    `${BASE_URL}${endpoint}${separator}api_key=${API_KEY}&language=en-US`
  );

  if (!res.ok) {
    throw new Error("TMDB request failed");
  }

  return res.json();
};

export const getTrending = async () => {
  const data = await fetcher("/trending/movie/week");
  return data.results;
};

export const getGenres = async () => {
  const data = await fetcher("/genre/movie/list");
  return data.genres;
};

export const getMoviesByGenre = async (genreId) => {
  const data = await fetcher(
    `/discover/movie?with_genres=${genreId}`
  );
  return data.results;
};

export const getMovieTrailer = async (movieId) => {
  const data = await fetcher(`/movie/${movieId}/videos`);
  return data.results?.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );
};
