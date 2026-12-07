import React from 'react'
import { useMovieContext } from '../context/MovieContext'
import MovieCard from './MovieCard'
const Favorites = () => {

    const { favorites } = useMovieContext();
    if (favorites.length > 0) {
        return (
            <div>
                <h2>Your Favourite Movies</h2>
                <div className="movie-grid">
                    {
                        (favorites.map((movie, item) => (
                            (<MovieCard movie={movie} key={movie.id} />)
                        )))
                    }
                </div>
            </div>
        )
    }
    return (
        <div className='favorite-empty'>
            <h2>No Favorites movies yet!</h2>
            <p>Why not start adding few Favorites movies</p>
        </div>
    )
}

export default Favorites