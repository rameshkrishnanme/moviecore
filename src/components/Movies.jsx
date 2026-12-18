import React from 'react'
import MovieCard from './MovieCard'

const Movies = ({ movies }) => {
    // throw new Error("Movie data is missing!");
    return (
        (movies.map((movie, item) => (
            (<MovieCard movie={movie} key={movie.id} />)
        )))
    )
}

export default Movies