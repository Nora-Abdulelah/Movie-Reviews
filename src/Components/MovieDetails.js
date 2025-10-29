import React, { useState, useEffect } from "react";
import {
  Container, Card, Navbar, Nav, Image, Row, Col, Button, Form
} from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { FaHeart, FaRegHeart, FaPlus, FaCheck } from "react-icons/fa";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(1);
  const [comment, setComment] = useState("");
  const [showAllReviews, setShowAllReviews] = useState(false);

  useEffect(() => {
    const fetchMovieAndReviews = async () => {
      try {
        const [movieRes, reviewsRes] = await Promise.all([
          axios.get(`/api/movies/${id}`),
          axios.get(`/api/reviews/${id}`)
        ]);
        setMovie({
          ...movieRes.data,
          reviews: reviewsRes.data
        });
      } catch (error) {
  console.error("❌ Failed to load movie data or reviews:", error);
      }
    };

    fetchMovieAndReviews();
  }, [id]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const checkIfFavorite = async () => {
      try {
        const res = await axios.get("/api/favorites/myfavorites", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const found = res.data.find((f) => f.movie._id === id);
        setIsFavorite(!!found);
      } catch (err) {
   console.error("❌ Failed to verify favorites:", err);
      }
    };

    const checkWatchlist = async () => {
      if (!movie) return;
      try {
        const res = await axios.get("/api/watchlist/mywatchlist", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const found = res.data.find((f) => f.movie._id === id);
        setIsInWatchlist(!!found);
      } catch (err) {
        console.error("❌ Failed to verify watchlist:", err);
      }
    };

    checkIfFavorite();
    checkWatchlist();
  }, [id, movie]);

  const handleFavoriteToggle = async () => {
    const token = localStorage.getItem("token");
    if (!token || !movie) return;
    try {
      if (isFavorite) {
        await axios.delete(`/api/favorites/${movie._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post(`/api/favorites/${movie._id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setIsFavorite(!isFavorite);
    } catch (err) {
      console.error("❌ Failed to update favorites:", err);
    }
  };

  const handleWatchlistToggle = async () => {
    const token = localStorage.getItem("token");
    if (!token || !movie) return;
    try {
      if (isInWatchlist) {
        await axios.delete(`/api/watchlist/${movie._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post(`/api/watchlist/${movie._id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setIsInWatchlist(!isInWatchlist);
    } catch (err) {
      console.error("❌ Failed to update watchlist:", err);
    }
  };
    const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      await axios.post(`/api/reviews/${id}`, {
        rating: Number(rating),
        comment: comment.trim()
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const reviewsRes = await axios.get(`/api/reviews/${id}`);
      setMovie((prev) => ({
        ...prev,
        reviews: reviewsRes.data
      }));
      setShowReviewForm(false);
      setRating(1);
      setComment("");
    } catch (error) {
      console.error("❌ Failed to submit review:", error.response?.data || error.message);
      alert("An error occurred while submitting the review.");
    }
  };

  if (!movie) {
    return (
      <Container className="text-center mt-5 text-light">
        ...Loading movie details
      </Container>
    );
  }

  return (
    <>
      <Navbar variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">MovieReview</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/exploremovies">Home</Nav.Link>
              <Nav.Link as={Link} to="/userprofile">Account</Nav.Link>
              <Nav.Link as={Link} to="/">Logout</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="p-4">
        <Card className="bg-dark text-light shadow-lg p-4" style={{ borderRadius: "12px" }}>
          <Row className="align-items-center">
            <Col md={8}>
              <Card.Body>
                <h2 className="fw-bold">{movie?.title || "🎬 Untitled Movie"}</h2>
                <p className="fs-6">{movie?.genre || "Unknown Genre"} | ⭐ {movie?.rating || "?"}/10</p>
                <p>{movie?.description || "No description available."}</p>

                {Array.isArray(movie?.cast) && movie.cast.length > 0 && (
                  <>
                    <h4 className="mt-4">Cast:</h4>
                    <ul className="text-start" style={{ paddingLeft: "20px" }}>
                      {movie.cast.map((actor, index) => (
                        <li key={index}>{actor}</li>
                      ))}
                    </ul>
                  </>
                )}
              </Card.Body>
            </Col>

            <Col md={4} className="text-center">
              <Image
                src={movie?.image || "https://via.placeholder.com/250x370?text=No+Image"}
                alt={movie?.title || "Untitled"}
                style={{
                  width: "100%",
                  maxWidth: "250px",
                  borderRadius: "12px",
                  objectFit: "cover"
                }}
              />
              <div className="mt-3">
                <Button variant="outline-light" className="me-3" onClick={handleFavoriteToggle}>
                  {isFavorite ? <FaHeart color="red" /> : <FaRegHeart />} Favorite
                </Button>
                <Button variant={isInWatchlist ? "success" : "outline-success"} onClick={handleWatchlistToggle}>
                  {isInWatchlist ? <FaCheck /> : <FaPlus />} Add to Watchlist
                </Button>
              </div>
            </Col>
          </Row>
        </Card>
      </Container>

      <Container className="mt-5 text-light">
        <h6 className="text-start mb-3">REVIEWS ⭐</h6>

        {Array.isArray(movie?.reviews) && movie.reviews.length > 0 ? (
          <>
            {movie.reviews
              .filter((r) => r.comment?.trim())
              .slice(0, 2)
              .map((review, index) => (
                <Card key={index} className="shadow p-3 mb-3 bg-secondary text-white">
                  <div className="d-flex align-items-center mb-2">
                    <img
                      src="https://th.bing.com/th/id/OIP.ItvA9eX1ZIYT8NHePqeuCgHaHa?w=202&h=202"
                      alt="avatar"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        marginRight: "10px"
                      }}
                    />
                    <strong>{review.username}</strong>
                  </div>
                  <Card.Text className="mb-1">⭐ {review.rating} / 5</Card.Text>
                  <Card.Text>"{review.comment}"</Card.Text>
                </Card>
              ))}

            {movie.reviews.filter((r) => r.comment?.trim()).length > 2 && (
              <div className="d-flex justify-content-start mt-3 mb-4">
                <Button
                  variant="outline-light"
                  onClick={() => setShowAllReviews(!showAllReviews)}
                >
                  {showAllReviews ? "Hide Reviews 🔼" : "Show All Reviews 🔽"}
                </Button>
              </div>
            )}
          </>
        ) : (
          <p>No reviews yet for this movie.</p>
        )}

        {showAllReviews && movie.reviews?.length > 2 && (
          <div className="mt-4">
            <h6 className="text-start mb-3">All Reviews 📖</h6>
            {movie.reviews
              .filter((r) => r.comment?.trim())
              .slice(2)
              .map((review, index) => (
                <Card key={index} className="shadow p-3 mb-3 bg-dark text-white">
                  <div className="d-flex align-items-center mb-2">
                    <img
                      src="https://th.bing.com/th/id/OIP.ItvA9eX1ZIYT8NHePqeuCgHaHa?w=202&h=202"
                      alt="avatar"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        marginRight: "10px"
                      }}
                    />
                    <strong>{review.username}</strong>
                  </div>
                  <Card.Text className="mb-1">⭐ {review.rating} / 5</Card.Text>
                  <Card.Text>"{review.comment}"</Card.Text>
                </Card>
              ))}
          </div>
        )}

        {!showReviewForm && (
          <Button variant="outline-warning" className="mt-4 mb-5" onClick={() => setShowReviewForm(true)}>
            ✍️ Write a Review
          </Button>
        )}

        {showReviewForm && (
          <Form onSubmit={handleReviewSubmit} className="mt-4">
            <Form.Group className="mb-2">
              <Form.Label>Rating (1 to 5)</Form.Label>
              <Form.Control
                type="number"
                min="1"
                max="5"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Your Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </Form.Group>
            <Button type="submit" variant="success" className="mt-3 mb-5">
              Submit Review
            </Button>
          </Form>
        )}
      </Container>

      <footer className="text-center p-3 bg-dark text-light">
        &copy; 2025 MovieReview - All Rights Reserved
      </footer>
    </>
  );
};

export default MovieDetails;