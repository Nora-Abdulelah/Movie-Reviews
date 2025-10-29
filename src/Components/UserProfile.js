import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container, Card, Button, Form, Row, Col, Dropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaGlobe } from "react-icons/fa";
import axios from "axios";

const UserProfile = () => {
// eslint-disable-next-line no-unused-vars
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [updatedName, setUpdatedName] = useState("");
  const [updatedEmail, setUpdatedEmail] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();
  const [userReviews, setUserReviews] = useState([]);
const [showAllReviews, setShowAllReviews] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
        setUpdatedName(res.data.username);
        setUpdatedEmail(res.data.email);
      })
      .catch((err) => {
        console.error("❌ Failed to load user data:", err);
      });

    axios
  .get("/api/favorites/myfavorites", {
    headers: { Authorization: `Bearer ${token}` }
  })
  .then((res) => {
    console.log("📦 Favorites data:", res.data);
    setFavorites(res.data.map((fav) => ({
  _id: fav.movie._id,
  title: fav.movie.title,
  image: fav.movie.image
})));
  })
  .catch((err) => {
    console.error("❌ Failed to load favorites:", err);
  });

    axios.get("/api/reviews/myreviews", {
  headers: { Authorization: `Bearer ${token}` }
})
.then((res) => {
  setUserReviews(res.data);
})
.catch((err) => {
  console.error("❌ Failed to load user reviews:", err);
});
  }, []);

  const handleSaveChanges = () => {
  const token = localStorage.getItem("token");
  if (!token) return;

  axios
    .put("/api/users/profile", {
      username: updatedName,
      email: updatedEmail,
    }, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => {
      setUser(res.data.user);
      setEditMode(false);
    })
    .catch((err) => {
      console.error("❌ Failed to save changes:", err);
      alert("An error occurred while updating the data.");
    });
};

const handleDeleteReview = async (reviewId) => {
  const token = localStorage.getItem("token");
  await axios.delete(`/api/reviews/${reviewId}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  setUserReviews((prev) => prev.filter((r) => r._id !== reviewId));
};

  return (
    <>
      {/* Header */}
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

      <Container className="mt-5 d-flex justify-content-center">
        <Card className="shadow-lg p-4 border-0 bg-transparent" style={{ width: "450px", textAlign: "center" }}>
          <Button
            variant="light"
            className="border-0 bg-transparent"
            onClick={() => setEditMode(!editMode)}
            style={{ position: "absolute", top: "10px", right: "10px" }}
          >
            ✏️
          </Button>

          <Card.Img
  variant="top"
  src="https://th.bing.com/th/id/OIP.ItvA9eX1ZIYT8NHePqeuCgHaHa?w=202&h=202&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
  alt="User Avatar"
  style={{
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    margin: "auto",
    marginBottom: "30px"
  }}
/>

          <Card.Body className="text-white p-0">
            {editMode ? (
              <Form className="text-start">
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={updatedName}
                    onChange={(e) => setUpdatedName(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={updatedEmail}
                    onChange={(e) => setUpdatedEmail(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="text-center">
                      <Button
                        variant="success"
                        className="mt-3"
                        onClick={handleSaveChanges}
                      >
                        Save Changes
                      </Button>
                </Form.Group>
              </Form>
            ) : (
              <>
                <Card.Title>{updatedName}</Card.Title>
                <Card.Text className="mt-1">{updatedEmail}</Card.Text>
              </>
            )}
          </Card.Body>

          <Row className="justify-content-between mt-4 p-2 text-white">
            <Col xs="auto">
              <Form.Check
                type="switch"
                id="darkModeSwitch"
                label={`Dark Mode: ${darkMode ? "ON" : "OFF"}`}
                checked={darkMode}
                onChange={() => setDarkMode(!darkMode)}
              />
            </Col>
            <Col xs="auto">
              <Dropdown>
                <Dropdown.Toggle variant="light">
                  <FaGlobe /> {language}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => setLanguage("English")}>English</Dropdown.Item>
                  <Dropdown.Item onClick={() => setLanguage("العربية")}>العربية</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Col>
          </Row>

          <Button
            variant="outline-danger"
            className="fw-bold rounded-pill"
            onClick={() => window.location.href = "/"}
            style={{ fontSize: "0.9rem", padding: "6px 12px", marginTop: "30px" }}
          >
            Log Out
          </Button>
        </Card>
      </Container>

      

      {/* FAVORITES */}
      {favorites.length > 0 && (
        <Container className="mt-5">
          <h6 className="text-start mb-3" style={{ fontSize: "1rem", fontWeight: "bold" }}>
            FAVORITES ❤️:
          </h6>
          <div style={{
            display: "flex",
            overflowX: "auto",
            gap: "12px",
            paddingBottom: "8px",
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }}>
            <style>{`div::-webkit-scrollbar { display: none; }`}</style>
            {favorites.map((movie) => (
              <div
                key={movie._id}
                style={{ flex: "0 0 auto", cursor: "pointer" }}
                onClick={() => navigate(`/moviedetails/${movie._id}`)}
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  title={movie.title}
                  style={{
                    width: "120px",
                    height: "180px",
                    borderRadius: "6px",
                    objectFit: "cover",
                    transition: "transform 0.3s ease"
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
            ))}
          </div>
        </Container>
      )}

       <Container className="mt-5 text-light">
  <h6 className="text-start mb-3">REVIEWS ⭐</h6>

  {userReviews.length === 0 ? (
    <p>No reviews yet.</p>
  ) : (
    <>
      {(showAllReviews ? userReviews : userReviews.slice(0, 2)).map((review) => (
        <Card key={review._id} className="shadow p-3 mb-3 bg-secondary text-white">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <Card.Title>{review.movieTitle || "🎬 Movie"}</Card.Title>
              <Card.Text>⭐ {review.rating} / 5</Card.Text>
              <Card.Text>"{review.comment}"</Card.Text>
            </div>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => handleDeleteReview(review._id)}
              title="Delete review"
            >
              🗑️
            </Button>
          </div>
        </Card>
      ))}

      {userReviews.length > 2 && (
        <Button
          variant="outline-light"
          className="mt-2"
          onClick={() => setShowAllReviews(!showAllReviews)}
        >
          {showAllReviews ? "Hide Reviews 🔼" : "Show All Reviews 🔽"}
        </Button>
      )}
    </>
  )}
</Container>

      {/* Footer */}
      <footer className="text-center p-3 bg-dark text-light mt-5">
        &copy; 2025 MovieReview - All Rights Reserved
      </footer>
    </>
  );
};

export default UserProfile;