import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addMovie, removeMovie } from "../context/movieSlice";

const WatchlistMovie = () => {
    const movies = useSelector((state) => state.movies.movies);
    const [newMovie, setNewMovie] = useState("");

    const dispatch = useDispatch();

    const handleClick = () => {
        if (newMovie) {
            dispatch(addMovie(newMovie));
            setNewMovie("");
        }
    }

    const handleDelete = (id) => {
        dispatch(removeMovie(id));
    }

    return (
        <div className="movie-info">
            Movie name <input type="text" onChange={(e) => setNewMovie(e.target.value)} value={newMovie} />
            <button onClick={handleClick}>Add Movie</button>
            <br />
            <h3>Movie List : {movies.length}</h3>
            {movies.map((item) => (
                <p key="{item.id}">{item.name} <button onClick={() => handleDelete(item.id)}>-</button></p>
            ))}
        </div>
    )
}

export default WatchlistMovie