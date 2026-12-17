import React from 'react'
import MovieCard from './MovieCard'

const Movies = ({ movies }) => {
    return (
        (movies.map((movie, item) => (
            (<MovieCard movie={movie} key={movie.id} />)
        )))
    )
}

export default Movies