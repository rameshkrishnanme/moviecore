import { useState, useEffect, Suspense, lazy, useTransition, useDeferredValue } from "react";
import MovieCard from "./MovieCard"
import { getPopularMovies, randomMovies, searchMovies } from "../services/api";
import { ErrorBoundary } from 'react-error-boundary';
import { createAsyncThunk } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";


function Home() {
    const [movies, setMovies] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const LazyMovies = lazy(() => import("./Movies"));
    const [isPending, startTransition] = useTransition();
    const deferredQuery = useDeferredValue(searchQuery);

    const dispatch = useDispatch();

    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


    useEffect(() => {
        const loadMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
                setError(null);
            } catch (err) {
                console.log(err);
                setError(err)
            }
            finally {
                setLoading(false);
            }
        }
        loadMovies();
    }, []);
    /*
        const movies = [
            { id: 1, title: "John Wick", releasedate: "2020", summary: "action movie" },
            { id: 2, title: "Inside Man", releasedate: "2023", summary: "Bank heist movie" },
            { id: 3, title: "Spider Man", releasedate: "2024", summary: "Family movie" },
            { id: 4, title: "Iron man", releasedate: "2025", summary: "Superhero movie" }
        ];
    */

    const apiSearch = async () => {
        try {
            const searchResults = await searchMovies(deferredQuery);
            setMovies(searchResults);
            setError(null);
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
        //setSearchQuery("");
    }

    useEffect(() => {
        startTransition(() => {
            if (deferredQuery.trim() == "") return;
            apiSearch();
        })
    }, [deferredQuery])

    const onMovieSearch = async (e) => {
        e.preventDefault();
        if (searchQuery.trim() == "") return;
        if (loading) return;
        setLoading(true)
        apiSearch(searchQuery)
    }

    const onRandomMovie = async () => {
        setLoading(true);
        try {
            dispatch(randomMovies()).then((response) => setMovies(response.payload));
            setError(null);
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

    function Spinner() {
        return <div className="loader"></div>;
    }

    const ErrorFallback = ({ error, resetErrorBoundary }) => {
        return (
            <div>
                <pre>Something went wrong! : {error?.message}</pre>
                <button onClick={resetErrorBoundary}>Try again</button>
            </div>
        );
    };

    return (
        <div className="home">
            <form onSubmit={onMovieSearch} name="search-form">
                <input type="search" placeholder="Search for movies..." className="search-text"
                    value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit" className="search-button">Search</button>
                <button disabled={loading} type="button" className="search-button" onClick={onRandomMovie}>Random Movies</button>
            </form>

            {error && <div className="error">{error}</div>}
            <div className="movie-grid">
                {
                    movies.length > 0 && (
                        <ErrorBoundary FallbackComponent={ErrorFallback}>
                            <Suspense fallback={<Spinner />}>
                                <LazyMovies movies={movies} />
                            </Suspense>
                        </ErrorBoundary>
                    )
                }
            </div>
        </div>
    )
}
export default Home;

/*

 (movie.title.toLowerCase().startsWith(searchQuery.toLowerCase()) &&

*/
