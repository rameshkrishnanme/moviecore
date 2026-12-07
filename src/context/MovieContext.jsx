import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {

    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const storedfavs = localStorage.getItem('favorites');
        if (storedfavs) setFavorites(JSON.parse(storedfavs))
    }, [])

    useEffect(() => {
        if (favorites.length > 0) {
            localStorage.setItem('favorites', JSON.stringify(favorites));
            const storedfavs = localStorage.getItem('favorites');
        }
    }, [favorites])

    const addToFavorites = (movie) => {
        setFavorites([...favorites, movie]);
    }

    const removeFromFavorites = (movie) => {
        setFavorites(prev => prev.filter(mov => mov.id !== movie.id));
    }

    const isFavourite = (movie) => {
        return favorites.some(mov => mov.id === movie.id);
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavourite
    }

    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    )
};