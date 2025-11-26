import '../CSS/Favourites.css'
import {useMovieContext} from "../contexts/MovieContext.jsx";
import MovieCard from "../components/MovieCard.jsx";

function Favourites() {

    const {favourites} = useMovieContext()

    if(favourites){
        return (

            <div className="favorites">
                <h2>Your Favorites</h2>
                <div className="movies-grid">
                    {favourites.map(movie => (
                        <MovieCard key={movie.id} movie={movie}/>
                    ))}
                </div>
            </div>

        )
    }

    return (
        <div className="favorites-empty">
            <h2>No Favourites Yet</h2>
            <p>Add some movies to your favourites to see them here.</p>
        </div>
    )
}

export default Favourites;