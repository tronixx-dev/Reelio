import { useEffect, useState } from "react";
import { getTrending, getMovieTrailer } from "../services/tmdb";
import "./Banner.css";

function Banner({ onMovieClick }) {
  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);

  useEffect(() => {
    async function loadBanner() {
      const movies = await getTrending();
      const random = movies[Math.floor(Math.random() * movies.length)];
      setMovie(random);

      const trailerData = await getMovieTrailer(random.id);
      setTrailer(trailerData);
    }

    loadBanner().catch(console.error);
  }, []);

  if (!movie) return null;

  return (
    <header className="banner">
      {/* VIDEO BACKGROUND */}
      {trailer ? (
        <iframe
          className="banner__video"
          src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1&loop=1&playlist=${trailer.key}&controls=0&showinfo=0`}
          title="Trailer"
          allow="autoplay; fullscreen"
        />
      ) : (
        <div
          className="banner__image"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
          }}
        />
      )}

      {/* GRADIENT OVERLAY */}
      <div className="banner__fade" />

      {/* CONTENT */}
      <div className="banner__content">
        <h1 className="banner__title">
          {movie.title || movie.name}
        </h1>

        <div className="banner__buttons">
          <button
            className="banner__button play"
            onClick={() => onMovieClick(movie)}
          >
            ▶ Play
          </button>
          <button className="banner__button list">
            + My List
          </button>
        </div>

        <p className="banner__description">
          {movie.overview}
        </p>
      </div>
    </header>
  );
}

export default Banner;
