import { useState} from "react";
function Carousel({items=[]}){
    const [index, setIndex]= useState(0);
    if (!items.length) return null;
    const movie = items[index];
    const image = `https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path}`;
    return (
        <div className="carousel">
            <button className="carousel-btn prev" onClick={()=> setIndex((index-1 + items.length) % items.length)}>&lt;</button>
            <div className="carousel-content">
                <img src={image} alt={movie.title || movie.name || movie.original_name} />
                <div className="carousel-info">
                    <h2>{movie.title || movie.name || movie.original_name}</h2>
                </div>
            </div>
            <button className="carousel-btn next" onClick={()=> setIndex((index+1) % items.length)}>&gt;</button>
            <div className="carousel-indicators">
                {items.map((_, i) => (
                    <span 
                        key={i} 
                        className={`indicator ${i === index ? 'active' : ''}`}
                        onClick={() => setIndex(i)}
                    />
                ))}
            </div>
        </div>
    )
}
export default Carousel;
