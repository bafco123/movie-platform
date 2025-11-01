// frontend/src/utils/omdbApi.js
import axios from "axios";

const OMDB_API_KEY = "YOUR_OMDB_API_KEY"; // replace with your key from omdbapi.com
const OMDB_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  const res = await axios.get(`${OMDB_URL}?apikey=${OMDB_API_KEY}&s=${query}`);
  return res.data.Search || [];
};

export const getMovieDetails = async (imdbID) => {
  const res = await axios.get(`${OMDB_URL}?apikey=${OMDB_API_KEY}&i=${imdbID}`);
  return res.data;
};
