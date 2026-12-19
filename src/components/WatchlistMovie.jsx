import { useState } from "react";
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
        <section className="watchlist">
            <header className="watchlist-header">
                <div>
                    <p className="watchlist-eyebrow">YOUR COLLECTION</p>
                    <h1>Movie Watchlist</h1>
                    <p className="watchlist-subtitle">Keep track of the movies you want to watch.</p>
                </div>
                <span className="watchlist-count">
                    {movies.length} {movies.length === 1 ? "movie" : "movies"}
                </span>
            </header>

            <form
                className="watchlist-form"
                onSubmit={(event) => {
                    event.preventDefault();
                    handleClick();
                }}
            >
                <label className="watchlist-label" htmlFor="watchlist-movie-name">
                    Add a movie
                </label>
                <div className="watchlist-controls">
                    <input
                        id="watchlist-movie-name"
                        type="text"
                        placeholder="e.g. The Grand Budapest Hotel"
                        onChange={(event) => setNewMovie(event.target.value)}
                        value={newMovie}
                    />
                    <button type="submit">Add movie</button>
                </div>
            </form>

            <div className="watchlist-list">
                <div className="watchlist-list-heading" aria-hidden="true">
                    <span>Movie</span>
                    <span>Action</span>
                </div>
                {movies.length > 0 ? (
                    movies.map((item, index) => (
                        <article className="watchlist-item" key={item.id}>
                            <span className="watchlist-number">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <h2>{item.name}</h2>
                            <button
                                className="watchlist-remove"
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                aria-label={`Remove ${item.name} from watchlist`}
                            >
                                Remove
                            </button>
                        </article>
                    ))
                ) : (
                    <p className="watchlist-empty">Your watchlist is empty. Add a movie to get started.</p>
                )}
            </div>
        </section>
    )
}

export default WatchlistMovie