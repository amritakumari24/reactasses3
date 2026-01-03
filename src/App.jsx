import { useEffect } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux';
import axios from "axios";
import Header from  './assets/components/Header';
import Carousel from './assets/components/Carousel';
import MovieCard from './assets/components/Moviecard';
import MovieDetail from './assets/components/Moviedetails';
import { initialzeMovies } from './reducers/Moviereducer';  
import './App.css';


const API = "https://api.themoviedb.org/3/movie/popular?api_key=e366d974f73ae203397850eadc7bce1f"

function App() {
  
const dispatch = useDispatch();
const movies = useSelector((state)=>
  state.movies
);
const selectedMovie = useSelector((state)=>
  state.selectedMovie
);

useEffect(() => {
  axios.get(API)
  .then((response)=>{
    dispatch(initialzeMovies(response.data.results));
  })
  }, [dispatch]);
  if (selectedMovie){
    return <MovieDetail movieId={selectedMovie} />  
  }
  return (
    <>


<Header />
<Carousel items={movies.slice(0,8)} />
<div className="grid">
{movies.map((movie)=>(
  <MovieCard key={movie.id} movie={movie} />
))}
</div>


</>
  )
}

export default App
