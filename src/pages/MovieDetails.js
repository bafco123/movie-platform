import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../utils/api";
import axios from "axios";
import "./MovieDetails.css";

const MovieDetails = () => {
  const { id } = useParams(); // movie imdbID
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieDetails(id);
        setMovie(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching movie:", error);
        setLoading(false);
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/reviews/${id}`);
        setReviews(res.data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    fetchMovie();
    fetchReviews();
  }, [id]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    try {
      const newReview = { movieId: id, text: reviewText, rating: rating };
      await axios.post("http://localhost:5000/reviews", newReview);
      setReviews([...reviews, newReview]);
      setReviewText("");
      setRating(5);
    } catch (error) {
      console.error("Error adding review:", error);
    }
  };

  const handleDeleteReview = async (index) => {
    try {
      const reviewToDelete = reviews[index];
      await axios.delete(`http://localhost:5000/reviews/${reviewToDelete.id}`);
      const updatedReviews = reviews.filter((_, i) => i !== index);
      setReviews(updatedReviews);
    } catch (error) {
      console.error("Error deleting review:", error);
    }
  };

  if (loading) return <p className="loading">Loading movie details...</p>;
  if (!movie) return <p className="error">Movie not found!</p>;

  return (
    <div className="movie-details">
      <div className="movie-info">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Poster"
          }
          alt={movie.Title}
        />
        <div className="details">
          <h2>{movie.Title}</h2>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Director:</strong> {movie.Director}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
          <p><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}</p>
        </div>
      </div>

      <hr className="divider" />

      <div className="review-section">
        <h3>User Reviews</h3>
        <form className="review-form" onSubmit={handleAddReview}>
          <textarea
            placeholder="Write your review here..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            required
          ></textarea>
          <div className="rating-control">
            <label>Rating:</label>
            <input
              type="number"
              min="1"
              max="10"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />
          </div>
          <button type="submit">Submit Review</button>
        </form>

        <div className="reviews-list">
          {reviews.length > 0 ? (
            reviews.map((rev, index) => (
              <div key={index} className="review-card">
                <p>{rev.text}</p>
                <p>⭐ {rev.rating}</p>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteReview(index)}
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p>No reviews yet. Be the first to review!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
