import { useState } from "react";
import MovieCard from "../components/MovieCard";
import { Link } from "react-router-dom";
import "../css/Home.css";

function Home({ movies, onDeleteMovie, onSearch }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">Search</button>
      </form>

      <Link to="/add" className="add-movie-button">Add Movie</Link>

      <div className="movies-grid">
        {movies && movies.length > 0 ? (
          movies.map((movie) => (
            <MovieCard
              movie={movie}
              key={movie.imdbID}
              onDeleteMovie={onDeleteMovie}
            />
          ))
        ) : (
          <div>No movies found.</div>
        )}
      </div>
    </div>
  );
}

export default Home;