import axios from "axios";

// OMDb API configuration
const API_KEY = "f77db80e"; // You can replace with your own OMDb key from http://www.omdbapi.com/apikey.aspx
const BASE_URL = "https://www.omdbapi.com/";

// ✅ Fetch trending or popular movies (custom — OMDb doesn't have "trending", so we use a fixed list)
export const fetchTrendingMovies = async () => {
  const movies = ["Avengers", "Inception", "Interstellar", "Joker", "Frozen", "Titanic"];
  try {
    const requests = movies.map((title) =>
      axios.get(BASE_URL, { params: { apikey: API_KEY, t: title } })
    );
    const responses = await Promise.all(requests);
    return responses.map((res) => res.data);
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    throw error;
  }
};

// ✅ Search movies by name
export const searchMovies = async (query) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { apikey: API_KEY, s: query },
    });
    return response.data.Search || [];
  } catch (error) {
    console.error("Error searching movies:", error);
    throw error;
  }
};

// ✅ Get detailed movie info
export const getMovieDetails = async (id) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: { apikey: API_KEY, i: id },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};
