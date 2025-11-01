import React, { useState } from "react";
import { searchMovies } from "../utils/api";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

const Home = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    const results = await searchMovies(query);
    setMovies(results);
  };

  return (
    <Container className="mt-4">
      <h1 className="text-center mb-4">Movie Review Platform</h1>

      <Form onSubmit={handleSearch} className="mb-4">
        <Form.Group className="d-flex">
          <Form.Control
            type="text"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button type="submit" variant="primary" className="ms-2">Search</Button>
        </Form.Group>
      </Form>

      <Row>
        {movies.length > 0 ? (
          movies.map((movie) => (
            <Col md={3} className="mb-3" key={movie.imdbID}>
              <Card>
                <Card.Img variant="top" src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"} />
                <Card.Body>
                  <Card.Title>{movie.Title}</Card.Title>
                  <Card.Text>{movie.Year}</Card.Text>
                  <Link
                    to={`/add-review?imdbID=${movie.imdbID}`}
                    className="btn btn-primary w-100"
                  >
                    Review
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <p className="text-center">Search for movies to get started.</p>
        )}
      </Row>
    </Container>
  );
};

export default Home;
