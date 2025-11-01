// frontend/src/pages/EditReview.js
import React, { useEffect, useState } from "react";
import { getReviewById, updateReview } from "../utils/backendApi";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Form, Button, Spinner } from "react-bootstrap";

export default function EditReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getReviewById(id);
        setReview(data);
      } catch (err) {
        console.error("load review err", err);
        setReview(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div className="text-center"><Spinner animation="border" /> Loading...</div>;
  if (!review) return <div className="alert alert-warning">Review not found.</div>;

  const handleChange = (e) => setReview({ ...review, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateReview(id, {
        title: review.title,
        rating: Number(review.rating),
        content: review.content || review.comment
      });
      navigate("/reviews");
    } catch (err) {
      console.error("update err", err);
      alert("Failed to update review");
    }
  };

  return (
    <Container>
      <h2 className="mb-4">Edit Review</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Movie Title</Form.Label>
          <Form.Control name="title" value={review.title || ""} onChange={handleChange} required/>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Rating</Form.Label>
          <Form.Control name="rating" type="number" min="1" max="5" value={review.rating || ""} onChange={handleChange} required/>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Review</Form.Label>
          <Form.Control as="textarea" rows={5} name="content" value={review.content || review.comment || ""} onChange={handleChange} required/>
        </Form.Group>

        <Button type="submit">Save</Button>
      </Form>
    </Container>
  );
}
