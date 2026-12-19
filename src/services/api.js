import { createAsyncThunk } from "@reduxjs/toolkit";

const API_KEY = "c181183ac40643ea7ed227eeeb7cb3bd";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};



export const randomMovies = createAsyncThunk('movie/random', async () => {
  const randomNumber = Math.floor(Math.random() * 500) + 1;
  const response = await fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&page=${randomNumber}`);
  const data = await response.json();
  return data.results;
});