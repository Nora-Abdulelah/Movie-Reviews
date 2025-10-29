import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container, Carousel, Card, Button, Form, InputGroup, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";
import axios from "axios";



const ExploreMovies = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  
const [watchlist, setWatchlist] = useState([]);

useEffect(() => {
  const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
  setWatchlist(saved);
}, []);

  const [movies, setMovies] = useState([]);

useEffect(() => {
 axios.get("/api/movies")
  .then((res) => {
    console.log("Response:", res.data);
    setMovies(Array.isArray(res.data) ? res.data : []);
  })
.catch((err) => console.error("Failed to load movies:", err));
}, []);

const filteredMovies = Array.isArray(movies)
  ? movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
  : [];


useEffect(() => {
  const fetchWatchlist = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await axios.get("/api/watchlist/mywatchlist", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const movies = res.data.map((item) => item.movie);
      setWatchlist(movies);
    } catch (err) {
  console.error("❌ Failed to fetch watchlist:", err);
    }
  };

  fetchWatchlist();
}, []);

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

     <Container className="mt-3 d-flex justify-content-between align-items-center">

  <Button variant="light" onClick={() => setShowSearch(!showSearch)} style={{ background: "transparent", color: "white", border: "none" }}>
    <FaSearch size={20} />
  </Button>

<h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: "bold" }} className="text-warning p-3 rounded text-center flex-grow-1">
   DISCOVER MOVIES 
</h2>
  <Nav.Link as={Link} to="/userprofile">
    <img
      src="https://th.bing.com/th/id/OIP.ItvA9eX1ZIYT8NHePqeuCgHaHa?w=202&h=202&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" // صورة فارغة كـ avatar
      alt="User Avatar"
      style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover", cursor: "pointer" }}
    />
  </Nav.Link>
</Container>

{showSearch && (
  <Container className="mt-4 mb-3">
    <Form>
      <InputGroup style={{ maxWidth: "400px", margin: "auto" }}>
        <Form.Control
          type="text"
          placeholder="Search for a movie..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <Button variant="dark" onClick={() => setShowSearch(false)}>
          <FaTimes size={18} />
        </Button>
      </InputGroup>
    </Form>
  </Container>
)}

<div style={{ marginBottom: "20px" }}></div>

      <Container className="mt-5 text-center">
        <Carousel indicators={false} controls={true} interval={3000}>
          {filteredMovies.map((_, index) => index % 3 === 0 && (
            <Carousel.Item key={index}>
              <Row className="justify-content-center">
                {filteredMovies.slice(index, index + 3).map((movie) => (
                  <Col key={movie._id} sm={12} md={4}>
                    <Card className="shadow">
                      <Card.Img variant="top" src={movie.image} alt={movie.title} 
                        style={{ width: "100%", height: "350px", objectFit: "Cover", borderRadius: "8px" }} />
                      <Card.Body>
                        <Card.Title>{movie.title}</Card.Title>
                        <Card.Text>⭐ {movie.rating} / 5</Card.Text>
                        <Button variant="warning" as={Link} to={`/moviedetails/${movie._id}`} >
                          More details
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
        <Container className="mt-5">


          
  <h6 className="text-start mb-3" style={{ fontSize: "1rem", fontWeight: "bold" }}>TOP PICKS 🌟:</h6>

<div
  style={{
    display: "flex",
    overflowX: "auto",
    gap: "12px",
    paddingBottom: "8px",
    scrollbarWidth: "none",
    msOverflowStyle: "none"
  }}
>
  <style>{`
    div::-webkit-scrollbar {
      display: none;
    }
  `}</style>

  {movies.map((movie) => (
    <div key={movie._id} style={{ flex: "0 0 auto" }}>
      <Link to={`/moviedetails/${movie._id}`}>
        <img
          src={movie.image}
          alt={movie.title}
          title={movie.title}
          style={{
            width: "120px",
            height: "180px",
            borderRadius: "6px",
            objectFit: "cover",
            transition: "transform 0.3s ease",
            cursor: "pointer"
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
      </Link>
    </div>
  ))}
</div>
</Container>
{/* ACTORS Section */}
<Container className="mt-5">
  <h6 className="text-start mb-3" style={{ fontSize: "1rem", fontWeight: "bold" }}>ACTORS 🎭</h6>

  <div
    style={{
      display: "flex",
      overflowX: "auto",
      gap: "16px",
      paddingBottom: "10px",
      scrollbarWidth: "none",
      msOverflowStyle: "none"
    }}
  >
    <style>{`div::-webkit-scrollbar { display: none; }`}</style>

    {[
      { name: "Leonardo DiCaprio", img: "https://m.media-amazon.com/images/M/MV5BMTc1Njk5ODQ4Ml5BMl5BanBnXkFtZTcwMTMwOTM0OQ@@._V1_QL75_UX967.5_.jpg" },
{ name: "Emma Watson", img: "https://th.bing.com/th/id/OIP.1xKg075OKJAbbNo06ksfywHaJI?w=202&h=249&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
{ name: "Robert Downey Jr.", img: "https://th.bing.com/th/id/OIP.CMoVK_qZGE7O_USURzoP6QHaFu?w=202&h=156&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
{ name: "Zendaya", img: "https://th.bing.com/th/id/OIP.VL_p1mqJvlPeKuYYCEzQjgHaIv?w=202&h=238&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
{ name: "Chris Evans", img: "https://th.bing.com/th/id/OIP.l9CfrxuJkWs2wkcfDHFFhgHaHa?w=202&h=203&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
{ name: "Anne Hathaway", img: "https://th.bing.com/th/id/OIP.pLtmDMdqExj1-P_Ho8VsQQHaLG?w=202&h=303&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
{ name: "Tom Holland", img: "https://th.bing.com/th/id/OIP.pOjr_zkjSa55dR2sEBsVEgHaEK?w=202&h=113&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
{ name: "Natalie Portman", img: "https://th.bing.com/th/id/OIP.gd-TZcfUwrMNL10S7EXVgAHaK6?w=202&h=299&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
{ name: "Denzel Washington", img: "https://th.bing.com/th/id/OIP.zyMoMnaM2u5iCE5Xtuux1AHaHa?w=202&h=202&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
{ name: "Scarlett Johansson", img: "https://th.bing.com/th/id/OIP.UmNR69H8MW_eeHc-cfObygHaLH?w=202&h=303&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
    ].map((actor, index) => (
      <div key={index} style={{ flex: "0 0 auto", textAlign: "center" }}>
        <img
          src={actor.img}
          alt={actor.name}
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            objectFit: "cover",
            transition: "transform 0.3s ease",
            cursor: "pointer"
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
        <div style={{ fontSize: "0.8rem", color: "#555", marginTop: "6px" }}>{actor.name}</div>
      </div>
    ))}
  </div>
</Container>

{/* FAVORITES Section – hidden until data is ready */}
{false && (
  <Container className="mt-5">
    <h6 className="text-start mb-3" style={{ fontSize: "1rem", fontWeight: "bold" }}>FAVORITES ❤️</h6>
    <div
      style={{
        display: "flex",
        overflowX: "auto",
        gap: "12px",
        paddingBottom: "8px",
        scrollbarWidth: "none",
        msOverflowStyle: "none"
      }}
    >
      <style>{`div::-webkit-scrollbar { display: none; }`}</style>
    </div>
  </Container>
)}

{/* Favorites Section */}
{watchlist.length > 0 && (
  <Container className="mt-5">
    <h6 className="text-start mb-3" style={{ fontSize: "1rem", fontWeight: "bold" }}>
      Watch List 🎬
    </h6>
    <div
      style={{
        display: "flex",
        overflowX: "auto",
        gap: "12px",
        paddingBottom: "8px",
        scrollbarWidth: "none",
        msOverflowStyle: "none"
      }}
    >
      <style>{`div::-webkit-scrollbar { display: none; }`}</style>
      {watchlist.map((movie) => (
        <div key={movie._id} style={{ flex: "0 0 auto" }}>
          <Link to={`/moviedetails/${movie._id}`}>
            <img
              src={movie.image}
              alt={movie.title}
              style={{
                width: "120px",
                height: "180px",
                borderRadius: "6px",
                objectFit: "cover",
                cursor: "pointer",
                transition: "transform 0.3s ease"
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </Link>
        </div>
      ))}
    </div>
  </Container>
)}
      </Container>

     <footer className="text-center p-3 bg-dark text-light">
        &copy; 2025 MovieReview - All Rights Reserved
      </footer>
    </>
  );
};

export default ExploreMovies;