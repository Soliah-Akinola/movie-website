import '../Css/Favorites.css'
import { useMovieContext } from '../contexts/MovieContext';
import MovieCard from '../Components/MovieCard';

function Favorites() {
  const { favorites } = useMovieContext();
  if (favorites){
    return <div className="movies-grid">
        {favorites.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
  }
   

  return (

    <div>
        <h2 className="favorites">Your Favorites</h2>
    <div className="favorites-empty">
      <h1>No Favorites Movies Yet</h1>
      <p>Start adding movies to your favorites!</p>
    </div>
    </div>
  );
}

export default Favorites;