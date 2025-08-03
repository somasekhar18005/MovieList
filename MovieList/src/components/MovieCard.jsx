import { Link } from "react-router-dom";
import { useMovieContext } from "../contexts/MovieContext";
import "../css/MovieCard.css";

function MovieCard({ movie, onDeleteMovie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.imdbID);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    favorite ? removeFromFavorites(movie.imdbID) : addToFavorites(movie);
  };

  const handleDeleteClick = (e) => {
    e.preventDefault();
    if (window.confirm(`Delete ${movie.Title}?`)) {
      onDeleteMovie(movie.imdbID);
    }
  };

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdbID}`}>
        <img src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/500x750"} alt={movie.Title} />
      </Link>

      <div className="actions">
        <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={handleFavoriteClick}>♥</button>
        <button className="delete-btn" onClick={handleDeleteClick}>🗑️</button>
      </div>

      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </div>
  );
}

export default MovieCard;
