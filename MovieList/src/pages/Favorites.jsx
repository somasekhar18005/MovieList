// import "../css/Favorites.css";
// import { useMovieContext } from "../contexts/MovieContext";
// import MovieCard from "../components/MovieCard";

// function Favorites() {
//   const { favorites } = useMovieContext();

//   if (favorites) {
//     return (
//       <div className="favorites">
//         <h2>Your Favorites</h2>
//         <div className="movies-grid">
//           {favorites.map((movie) => (
//             <MovieCard movie={movie} key={movie.id} />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="favorites-empty">
//       <h2>No Favorite Movies Yet</h2>
//       <p>Start adding movies to your favorites and they will appear here!</p>
//     </div>
//   );
// }

// export default Favorites;

import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";
import "../css/Favorites.css";

function Favorites() {
  const { favorites } = useMovieContext();

  return (
    <div className="favorites">
      <h2>Favorites</h2>
      {favorites.length > 0 ? (
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      ) : (
        <p>No favorites yet.</p>
      )}
    </div>
  );
}

export default Favorites;
