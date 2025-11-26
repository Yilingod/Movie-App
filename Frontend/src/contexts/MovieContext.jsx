import react from "react";


const MovieContext = react.createContext()

export const useMovieContext = () => react.useContext(MovieContext)

export const MovieProvider = ({children}) => {

    const [favourites, setFavourites] = react.useState([])

    react.useEffect(() => {
        const storedFavourites = localStorage.getItem('favourites')
        if(storedFavourites) setFavourites(JSON.parse(storedFavourites))
    },[])

    react.useEffect(() => {
        localStorage.setItem('favourites', JSON.stringify(favourites))
    },[favourites])

    const addToFavourites = (movie) => {
        setFavourites([...favourites, movie])
    }

    const removeFromFavourites = (movieId) => {
        setFavourites(favourites.filter(movie => movie.id !== movieId))
    }

    const isFavourite = (movieId) => favourites.some(movie => movie.id === movieId)

    const value = {favourites, addToFavourites, removeFromFavourites, isFavourite}

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}