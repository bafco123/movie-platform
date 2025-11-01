import React, { useState } from "react";
import { searchMovies } from "../utils/api";
import { Link } from "react-router-dom";
import "./Search.css";

const Search = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const results = await searchMovies(query);
      setMovies(results);
    } catch (error) {
      console.error("Error searching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <header className="search-header">
        <h1>🎥 Search Movies you desire</h1>
        <p>Find any movie by name of your desire on bakuena's side</p>
      </header>

      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter movie title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search here</button>
      </form>

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Searching movies...</p>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.length > 0 ? (
            movies.map((movie) => (
              <div key={movie.imdbID} className="movie-card">
                <img
                  src={
                    movie.Poster !== "N/A"
                      ? movie.Poster
                      : "https://via.placeholder.com/200x300?text=No+Image"
                  }
                  alt={movie.Title}
                />
                <div className="movie-info">
                  <h3>{movie.Title}</h3>
                  <p>📅 {movie.Year}</p>
                  <p>🎞️ {movie.Type.toUpperCase()}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">No movies found. Try another title!</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;
