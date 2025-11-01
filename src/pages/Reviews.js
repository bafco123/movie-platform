// frontend/src/pages/Reviews.js
import React, { useEffect, useState } from "react";
import { getReviews, deleteReview } from "../utils/backendApi";
import { Container, Table, Button, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Reviews() {
  const [reviews, setReviews] = useState(null); // null = loading
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const load = async () => {
    setError(null);
    try {
      const data = await getReviews();
      setReviews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("load reviews err:", err);
      setError("Failed to load reviews");
      setReviews([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      setDeletingId(id);
      await deleteReview(id);
      await load();
    } catch (err) {
      console.error("delete err", err);
      alert("Failed to delete review");
    } finally {
      setDeletingId(null);
    }
  };

  if (reviews === null) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" /> <div>Loading reviews...</div>
      </Container>
    );
  }

  return (
    <Container>
      <h2 className="mb-4">All Reviews</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {reviews.length === 0 ? (
        <div className="p-4 bg-light rounded">
          No reviews yet. <Link to="/add-review">Add the first review</Link>.
        </div>
      ) : (
        <Table responsive bordered hover>
          <thead>
            <tr>
              <th>Movie</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Posted At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id}>
                <td>
                  {r.title}
                  <div className="text-muted small">{r.movieId ? `(${r.movieId})` : ""}</div>
                </td>
                <td>{r.rating}</td>
                <td>{r.content || r.comment || ""}</td>
                <td>{r.createdAt ? new Date(r.createdAt).toLocaleString() : "-"}</td>
                <td>
                  <Button as={Link} to={`/edit-review/${r.id}`} size="sm" variant="warning" className="me-2">
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(r.id)}
                    disabled={deletingId === r.id}
                  >
                    {deletingId === r.id ? "Deleting..." : "Delete"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}
