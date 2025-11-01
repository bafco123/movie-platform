import React from "react";
import { Card, Button } from "react-bootstrap";

function ReviewCard({ review }) {
  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <Card.Title>{review.movieTitle}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">Rating: {review.rating}/5</Card.Subtitle>
        <Card.Text>{review.content}</Card.Text>
        <Button variant="primary" size="sm" className="me-2">Edit</Button>
        <Button variant="danger" size="sm">Delete</Button>
      </Card.Body>
    </Card>
  );
}

export default ReviewCard;
