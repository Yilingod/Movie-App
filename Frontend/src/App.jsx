import {useState} from 'react'
import MovieCard from './components/MovieCard.jsx'
import {Route, Routes} from 'react-router'
import Home from './pages/Home.jsx'
import './CSS/App.css'
import Favourites from "./pages/Favourites.jsx";
import NavBar from "./components/NavBar.jsx";
import {MovieProvider} from "./contexts/MovieContext.jsx";

function App() {



    return (

        <MovieProvider>

            <NavBar/>
            <main className="main-content">

                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/favourites" element={<Favourites/>}/>
                </Routes>

            </main>
        </MovieProvider>
    )
}

export default App
