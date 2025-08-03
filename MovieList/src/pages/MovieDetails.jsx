import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/api";
import "../css/MovieDetails.css";

function MovieDetails({ movies, onDeleteMovie }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const selectedMovie = movies.find((m) => m.imdbID === id);

    if (!selectedMovie) {
      navigate("/");
      return;
    }

    // If API movie, fetch full details
    if (!id.startsWith("custom-")) {
      const fetchDetails = async () => {
        const data = await getMovieDetails(id);
        setMovie(data);
      };
      fetchDetails();
    } else {
      // Custom Movie, show as is
      setMovie(selectedMovie);
    }
  }, [id, movies, navigate]);

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${movie.Title}?`)) {
      onDeleteMovie(id);
      navigate("/");
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const filledStars = Math.round(Number(rating) / 2);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= filledStars ? "star filled" : "star"}>★</span>
      );
    }
    return stars;
  };

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="movie-details">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/500x750?text=No+Image"}
        alt={movie.Title}
        className="details-poster"
      />
      <div className="details-info">
        <h2>{movie.Title} ({movie.Year})</h2>
        <p><strong>Genre:</strong> {movie.Genre || "N/A"}</p>
        <p><strong>Plot:</strong> {movie.Plot || "N/A"}</p>
        <p><strong>IMDb Rating:</strong> {movie.imdbRating || movie.Rating || "N/A"} / 10</p>
        <div className="star-rating">{renderStars(movie.imdbRating || movie.Rating || 0)}</div>
        <button onClick={handleDelete} className="delete-btn">Delete</button>
      </div>
    </div>
  );
}

export default MovieDetails;
