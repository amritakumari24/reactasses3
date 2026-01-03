import { useDispatch } from "react-redux";  
import { setSelectedMovie } from "../../reducers/Selectreducer";

function MovieCard({movie}){
    const dispatch = useDispatch();
    const image = movie.poster_path || movie.backdrop_path? `https://image.tmdb.org/t/p/w500${movie.poster_path || movie.backdrop_path}` : "";
return (


<article className="movie-card" onClick={()=> dispatch(setSelectedMovie(movie.id))}>
    <img src={image} alt={movie.title || movie.name || movie.original_name} />
    <div className="movie-card-body">
        <h3>{movie.title || movie.name || movie.original_name}</h3>
        {movie.overview && <p>{movie.overview.slice(0, 120)}{movie.overview.length > 120 ? '...' : ''}</p>}
    </div>
</article>
)       



}
export default MovieCard;