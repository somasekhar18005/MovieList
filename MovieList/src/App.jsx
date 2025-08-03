import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import AddMovie from "./pages/AddMovie";
import MovieDetails from "./pages/MovieDetails";
import { MovieProvider } from "./contexts/MovieContext";
import { getPopularMovies, searchMovies } from "./services/api";

function App() {
  const [apiMovies, setApiMovies] = useState([]); // Static API Movies
  const [movies, setMovies] = useState([]);       // Displayed Movies (API + Custom)
  
  useEffect(() => {
    const loadMovies = async () => {
      const fetchedApiMovies = await getPopularMovies();
      const deletedMovieIds = JSON.parse(localStorage.getItem("deletedMovies")) || [];
      const filteredApiMovies = fetchedApiMovies.filter(m => !deletedMovieIds.includes(m.imdbID));

      const customMovies = JSON.parse(localStorage.getItem("customMovies")) || [];
      setApiMovies(filteredApiMovies);
      setMovies([...filteredApiMovies, ...customMovies]);
    };
    loadMovies();
  }, []);

  const handleAddMovie = (movie) => {
    const updatedMovies = [...movies, movie];
    setMovies(updatedMovies);

    const customMovies = updatedMovies.filter(m => m.imdbID.startsWith("custom-"));
    localStorage.setItem("customMovies", JSON.stringify(customMovies));
  };

  const handleDeleteMovie = (id) => {
    const updatedMovies = movies.filter(m => m.imdbID !== id);
    setMovies(updatedMovies);

    if (id.startsWith("custom-")) {
      const customMovies = updatedMovies.filter(m => m.imdbID.startsWith("custom-"));
      localStorage.setItem("customMovies", JSON.stringify(customMovies));
    } else {
      const deletedMovieIds = JSON.parse(localStorage.getItem("deletedMovies")) || [];
      localStorage.setItem("deletedMovies", JSON.stringify([...deletedMovieIds, id]));
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      // Reset to original API + Custom movies if search is empty
      const customMovies = JSON.parse(localStorage.getItem("customMovies")) || [];
      setMovies([...apiMovies, ...customMovies]);
      return;
    }

    const results = await searchMovies(query);
    const deletedMovieIds = JSON.parse(localStorage.getItem("deletedMovies")) || [];
    const filteredResults = results.filter(m => !deletedMovieIds.includes(m.imdbID));
    const customMovies = JSON.parse(localStorage.getItem("customMovies")) || [];

    setMovies([...filteredResults, ...customMovies]);
  };

  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home movies={movies} onDeleteMovie={handleDeleteMovie} onSearch={handleSearch} />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/add" element={<AddMovie onAddMovie={handleAddMovie} />} />
          <Route path="/movie/:id" element={<MovieDetails movies={movies} onDeleteMovie={handleDeleteMovie} />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
