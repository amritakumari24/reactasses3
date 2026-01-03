import { useEffect, useState} from 'react';
import  axios from "axios";
import { useDispatch } from 'react-redux';  
import { clearSelectedMovie } from '../../reducers/Selectreducer';  
const API_KEY = "e366d974f73ae203397850eadc7bce1f"
function MovieDetail({movieId}){
    const dispatch = useDispatch();
    const [data, setData] = useState(null);
    const [cast, setCast] = useState([]);
    const [trailer, setTrailer] = useState(null);   

    useEffect(()=>{
        Promise.all([
            axios.get(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=en-US`),
            axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}&language=en-US`),
            axios.get(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`)
        ]).then(([movieRes, creditsRes, videosRes])=>{ 
            setData(movieRes.data);
            setCast(creditsRes.data.cast.slice(0,6));
            const trailerVideo = videosRes.data.results.find(
                (video) => video.type === "Trailer" && video.site === "YouTube"
            );
            setTrailer(trailerVideo);
        });
    }, [movieId]);

if (!data) return <div>Loading...</div>;
const backdropImage = data.backdrop_path ? `https://image.tmdb.org/t/p/original${data.backdrop_path}` : "";
const posterImage = data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : "";
const releaseYear = data.release_date ? new Date(data.release_date).getFullYear() : "";
return(
    <div className="movie-detail">
        <button onClick={()=> dispatch(clearSelectedMovie())}>Close</button>
        {backdropImage && <img src={backdropImage} alt="backdrop" className="backdrop" />}
        {posterImage && <img src={posterImage} alt="poster" className="poster" />}
        <h2>{data.title}</h2>
        <p>⭐ {data.vote_average}</p>
        <p>Year: {releaseYear}</p>
        {data.runtime && <p>Runtime: {data.runtime} min</p>}
        {data.genres && <p>Genres: {data.genres.map(g => g.name).join(", ")}</p>}
        <p>{data.overview}</p>

        {trailer && (
            <iframe 
            width="560" 
            height="315" 
            src={`https://www.youtube.com/embed/${trailer.key}`}
            />
        )}

        <h3>Cast</h3>
        <ul>
            {cast.map((c)=>(
                <li key={c.id}>{c.name}</li>
            ))}
        </ul>
    </div>
)



}
export default MovieDetail;