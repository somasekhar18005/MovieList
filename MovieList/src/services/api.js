const API_KEY = "11d343a3";
const BASE_URL = "http://www.omdbapi.com/";

// 🟢 Simulate Popular Movies by Hardcoding a Search
export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}?s=Avengers&apikey=${API_KEY}`);
  const data = await response.json();
  return data.Search || [];  // OMDb returns 'Search' array
};

// 🟢 Search Movies by Query
export const searchMovies = async (query) => {
  const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
  const data = await response.json();
  return data.Search || [];
};

// 🟢 Get Movie Details by IMDb ID
export const getMovieDetails = async (imdbID) => {
  const response = await fetch(`${BASE_URL}?i=${imdbID}&apikey=${API_KEY}`);
  const data = await response.json();
  return data;
};
