// frontend/src/pages/AddReview.js
import React, { useState, useEffect } from "react";
import { Form, Button, Container, Card } from "react-bootstrap";
import { addReview as backendAddReview } from "../utils/backendApi";
import { searchMovies } from "../utils/omdbApi";
import { useNavigate, useLocation } from "react-router-dom";

export default function AddReview() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryTitle = new URLSearchParams(location.search).get("title") || "";

  const [title, setTitle] = useState(queryTitle);
  const [movieSearchTerm, setMovieSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loadingSearch, setLoadingSearch] = useState(false);

  useEffect(() => {
    if (queryTitle && !title) setTitle(queryTitle);
  }, [queryTitle, title]);

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (!movieSearchTerm) {
        setSearchResults([]);
        return;
      }
      try {
        setLoadingSearch(true);
        const res = await searchMovies(movieSearchTerm);
        setSearchResults(res || []);
      } catch (err) {
        console.error("search err", err);
        setSearchResults([]);
      } finally {
        setLoadingSearch(false);
      }
    }, 500);
    return () => clearTimeout(delay);
  }, [movieSearchTerm]);

  const handleSelectMovie = (m) => {
    setSelectedMovie(m);
    setTitle(m.Title || m.title || "");
    setSearchResults([]);
    setMovieSearchTerm("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Build payload for backend
    const payload = {
      movieId: selectedMovie?.imdbID || null,
      title: title,
      poster: selectedMovie?.Poster || null,
      rating: Number(rating),
      content: comment,
      user: "anonymous"
    };

    try {
      await backendAddReview(payload);
      navigate("/reviews");
    } catch (err) {
      console.error("add review err", err);
      alert("Failed to add review");
    }
  };

  return (
    <Container>
      <h2 className="mb-4">Add Review</h2>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Search Movie (type to search)</Form.Label>
          <Form.Control
            value={movieSearchTerm}
            onChange={(e) => setMovieSearchTerm(e.target.value)}
            placeholder="Search for a movie to attach"
          />
        </Form.Group>

        {loadingSearch && <div className="mb-3">Searching...</div>}

        {searchResults.length > 0 && (
          <div className="mb-3">
            {searchResults.map((m) => (
              <Card key={m.imdbID} className="mb-2" onClick={() => handleSelectMovie(m)} style={{cursor: "pointer"}}>
                <Card.Body className="d-flex align-items-center">
                  <img src={m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/50x70"} alt={m.Title} style={{width:50, marginRight:12}}/>
                  <div>
                    <strong>{m.Title}</strong><div className="text-muted small">{m.Year}</div>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}

        <Form.Group className="mb-3">
          <Form.Label>Movie Title</Form.Label>
          <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Rating</Form.Label>
          <Form.Select value={rating} onChange={(e) => setRating(e.target.value)}>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Review</Form.Label>
          <Form.Control as="textarea" rows={4} value={comment} onChange={(e) => setComment(e.target.value)} required />
        </Form.Group>

        <Button type="submit">Submit</Button>
      </Form>
    </Container>
  );
}
