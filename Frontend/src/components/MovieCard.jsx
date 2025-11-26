import '../CSS/MovieCard.css'
import {useMovieContext} from "../contexts/MovieContext.jsx";

function MovieCard({movie}) {


    const {addToFavourites, removeFromFavourites, isFavourite} = useMovieContext()
    const favorite = isFavourite(movie.id)

    function handleFavouriteClick(e) {
       e.preventDefault()
        console.log(movie.id)
        if(favorite) removeFromFavourites(movie.id)
        else addToFavourites(movie)


    }

    return(
        <div className="movie-card">
            <div className='movie-poster'>
                <img src={`http://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className='movie-overlay'>
                    <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={handleFavouriteClick}>

                        ♥
                    </button>
                </div>
            </div>

            <div className='movie-info'>
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    )
}

export default MovieCard