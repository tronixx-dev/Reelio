import { useEffect, useState } from "react";
import "./MovieRow.css";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w300";

function MovieRow({ title, fetchMovies, onMovieClick }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies()
      .then(setMovies)
      .catch(console.error);
  }, [fetchMovies]);

  if (!movies.length) return null;

  return (
    <section className="row">
      <h2>{title}</h2>

      <div className="row__posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className="row__poster"
            src={`${IMAGE_BASE}${movie.poster_path}`}
            alt={movie.title}
            onClick={() => onMovieClick(movie)}
          />
        ))}
      </div>
    </section>
  );
}

export default MovieRow;
