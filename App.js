import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data.data));
  }, []);

  if (selectedMovie) {
  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => setSelectedMovie(null)}>
        Back
      </button>

      <h1>{selectedMovie.original_title}</h1>
      <p>{selectedMovie.overview}</p>
      <p>{selectedMovie.tagline}</p>
      <p>{selectedMovie.release_date}</p>
      <p>{selectedMovie.runtime} mins</p>
      <p>{selectedMovie.status}</p>
      <p>Rating: {selectedMovie.vote_average}</p>
    </div>
  );
}

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movie List</h1>
      <div className="movie-grid">

      {movies.map((movie) => (
        <div
        className="movie-card"
          key={movie.id}
          onClick={() => setSelectedMovie(movie)}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h1>{movie.title}</h1>

<p>ID: {movie.id}</p>

<p>Original Title: {movie.original_title}</p>

<p>Tagline: {movie.tagline}</p>

<p>{movie.overview}</p>

<p>{movie.release_date}</p>

<p>{movie.runtime} mins</p>

<p>{movie.status}</p>

<p>Rating: {movie.vote_average}</p>

<p>Vote Count: {movie.vote_count}</p>
        </div>
      ))}
    </div>
    </div>
  );
}

export default App;