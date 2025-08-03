import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditMovie({ movies, onEditMovie }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movieData, setMovieData] = useState(null);

  useEffect(() => {
    const foundMovie = movies.find(m => m.imdbID === id);
    if (foundMovie) {
      setMovieData(foundMovie);
    } else {
      navigate('/');
    }
  }, [id, movies, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMovieData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onEditMovie(movieData);
    navigate('/');
  };

  if (!movieData) return null;

  return (
    <div className="edit-movie">
      <h2>Edit Movie</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="Title"
          value={movieData.Title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="Year"
          value={movieData.Year}
          onChange={handleChange}
          required
        />
        <textarea
          name="Plot"
          value={movieData.Plot || ''}
          onChange={handleChange}
          placeholder="Plot"
        />
        <input
          type="text"
          name="Genre"
          value={movieData.Genre || ''}
          onChange={handleChange}
          placeholder="Genre"
        />
        <input
          type="text"
          name="Director"
          value={movieData.Director || ''}
          onChange={handleChange}
          placeholder="Director"
        />
        <input
          type="text"
          name="Actors"
          value={movieData.Actors || ''}
          onChange={handleChange}
          placeholder="Actors"
        />
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditMovie;
