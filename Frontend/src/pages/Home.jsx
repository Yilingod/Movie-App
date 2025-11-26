import {useState,useEffect} from "react";
import MovieCard from "../components/MovieCard.jsx";
import '../CSS/Home.css'
import {getPopularMovies, searchMovies} from "../services/api.js";


function Home() {

    const [searchQuery, setSearchQuery] = useState('')
    const [movies, setMovies] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

   useEffect(() => {

       const loadPopularMovies = async () => {
           try{
               const popularMovies = await getPopularMovies()
               setMovies(popularMovies)
           }
           catch(error){
               setError("Failed to load movies . . .")
               console.error(error)
           }
           finally{
               setLoading(false)
           }
       }

       loadPopularMovies()
   },[])

    const handleSearch = async (e) => {
        console.log("srgqwegwqeg")
        e.preventDefault()

        if(searchQuery.trim() === '') return
        if(loading) return

        setLoading(true)

        try{
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults)
            setError(null)

        }catch(error){
            console.error(error)
            setError("Failed to search movies . . .")
        }finally {
            setLoading(false)
        }


        setSearchQuery('')
    }

    return (
        <div className="home">

            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Search movies..."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Search</button>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? (<div className="loading">Loading...</div>)
                :(<div className="movies-grid">
                    {movies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>)
            }


        </div>
    )
}

export default Home
