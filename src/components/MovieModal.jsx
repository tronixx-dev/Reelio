import { useEffect, useState } from "react";
import { getMovieTrailer } from "../services/tmdb";

function MovieModal({ movie, onClose }) {
  const [trailer, setTrailer] = useState(null);

  useEffect(() => {
    if (!movie) return;

    getMovieTrailer(movie.id)
      .then(setTrailer)
      .catch(console.error);
  }, [movie]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{ width: "80%", maxWidth: "900px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {trailer ? (
          <iframe
            width="100%"
            height="500"
            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1`}
            title="Trailer"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : (
          <p style={{ color: "white" }}>Loading trailer…</p>
        )}
      </div>
    </div>
  );
}

export default MovieModal;
