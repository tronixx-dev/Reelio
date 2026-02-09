import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import MovieRow from "./components/MovieRow";
import MovieModal from "./components/MovieModal";

import {
  getTrending,
  getGenres,
  getMoviesByGenre,
} from "./services/tmdb";

function App() {
  const [genres, setGenres] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    getGenres()
      .then(setGenres)
      .catch(console.error);
  }, []);

  return (
    <div className="app">
      <Navbar />

      <Banner onMovieClick={setSelectedMovie} />

      {/* Trending */}
      <MovieRow
        title="Trending Now"
        fetchMovies={getTrending}
        onMovieClick={setSelectedMovie}
      />

      {/* Dynamic Genres */}
      {genres.map((genre) => (
        <MovieRow
          key={genre.id}
          title={genre.name}
          fetchMovies={() => getMoviesByGenre(genre.id)}
          onMovieClick={setSelectedMovie}
        />
      ))}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default App;
