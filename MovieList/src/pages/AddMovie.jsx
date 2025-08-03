import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AddMovie({ onAddMovie }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    Title: "",
    Year: "",
    Plot: "",
    Genre: "",
    Director: "",
    Actors: "",
    Poster: "",
    Rating: ""
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "PosterFile" && files.length > 0) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, Poster: reader.result });
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const customMovie = {
      ...formData,
      imdbID: `custom-${Date.now()}`
    };
    onAddMovie(customMovie);
    navigate("/");
  };

  return (
    <div className="add-movie">
      <h2>Add a New Movie</h2>
      <form onSubmit={handleSubmit} className="add-movie-form">
        <input type="text" name="Title" placeholder="Title" value={formData.Title} onChange={handleChange} required />
        <input type="text" name="Year" placeholder="Year" value={formData.Year} onChange={handleChange} required />
        <textarea name="Plot" placeholder="Plot" value={formData.Plot} onChange={handleChange} />
        <input type="text" name="Genre" placeholder="Genre" value={formData.Genre} onChange={handleChange} />
        <input type="text" name="Director" placeholder="Director" value={formData.Director} onChange={handleChange} />
        <input type="text" name="Actors" placeholder="Actors" value={formData.Actors} onChange={handleChange} />

        {/* Poster upload */}
        <input type="file" name="PosterFile" accept="image/*" onChange={handleChange} />

        {/* ⭐ New Rating Field */}
        <input
          type="number"
          name="Rating"
          placeholder="Rating (out of 10)"
          value={formData.Rating}
          onChange={handleChange}
          min="0"
          max="10"
          step="0.1"
          required
        />

        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default AddMovie;
