import React from "react";
import { Navbar, Nav, Container, Carousel, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <Navbar  variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">MovieReview</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/register">Register</Nav.Link>
              <Nav.Link as={Link} to="/login">Login</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Carousel indicators={false} controls={false} interval={3000}>
          <Carousel.Item>
            <Row>
              <Col lg={4} md={6} xs={12}>
                <img className="w-100 " src="https://th.bing.com/th/id/OIP.yUY2-NVUvBOwisfuhnzamAHaLK?w=202&h=304&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="Inception" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
              <Col lg={4} md={6} xs={12} className="d-none d-md-block">
                <img className="w-100" src="https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SY679_.jpg" alt="Interstellar" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
              <Col lg={4} md={6} xs={12} className="d-none d-lg-block">
                <img className="w-100" src="https://th.bing.com/th/id/OIP.H0hnt1nbEWrG_PhWkwbdDAHaLH?w=202&h=303&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="The Dark Knight" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
            </Row>
          </Carousel.Item>

          <Carousel.Item>
            <Row>
              <Col lg={4} md={6} xs={12}>
                <img className="w-100" src="https://th.bing.com/th/id/OIP.-6TGwYgfzcuBNWDjjEOpHQHaKs?w=202&h=293&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="Joker" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
              <Col lg={4} md={6} xs={12} className="d-none d-md-block">
                <img className="w-100" src="https://th.bing.com/th/id/OIP.UfX_bD6PAFkRKE8v-ZFIuAHaLH?w=202&h=303&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="Titanic" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
              <Col lg={4} md={6} xs={12} className="d-none d-lg-block">
                <img className="w-100" src="https://th.bing.com/th/id/OIP.iklRyrJeTN6NO_tUxzkuEgHaKo?w=202&h=290&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="Avatar" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
            </Row>
          </Carousel.Item>

          <Carousel.Item>
            <Row>
              <Col lg={4} md={6} xs={12}>
                <img className="w-100" src="https://th.bing.com/th/id/OIP.yBRJr-Wkd2R0CW5Y-xJ38wHaK_?w=202&h=300&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="Joker" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
              <Col lg={4} md={6} xs={12} className="d-none d-md-block">
                <img className="w-100" src="https://th.bing.com/th/id/OIP.BcD721D0DxKn0CR6O9gSNQHaK-?w=202&h=300&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="Titanic" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
              <Col lg={4} md={6} xs={12} className="d-none d-lg-block">
                <img className="w-100" src="https://th.bing.com/th/id/OIP.g0vsY7g4HJZDsUc_HUMpPAHaLH?w=202&h=303&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" alt="Avatar" style={{ height: "69vh", objectFit: "contain" }} />
              </Col>
            </Row>
          </Carousel.Item>

        </Carousel>
      </Container>

      <footer className="text-center p-3 bg-dark text-light mt-5">
        &copy; 2025 MovieReview - All Rights Reserved
      </footer>
    </>
  );
};

export default Home;