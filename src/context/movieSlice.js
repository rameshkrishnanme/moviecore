import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    movies: [
        { id: 1, name: "Spider Man" },
        { id: 2, name: "Iron Man" }
    ]
}

const movieSlice = createSlice({
    name: "movies",
    initialState,
    reducers: {
        addMovie: (state, action) => {
            const newID = state.movies.length ? state.movies[state.movies.length - 1].id + 1 : 1;   
            const newMovieObj = {id:newID, name:action.payload};
            state.movies.push(newMovieObj);
        },
        removeMovie: (state, action) => {
            state.movies = state.movies.filter(f => f.id != action.payload);
        }

    }
})

export const { addMovie, removeMovie } = movieSlice.actions;
export default movieSlice.reducer;