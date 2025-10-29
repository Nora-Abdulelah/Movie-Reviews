import React, { useState } from "react";
import axios from "axios";
import { Navbar, Nav, Container, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaFacebook } from "react-icons/fa";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please double-check.");
      return;
    }

    try {
      await axios.post("/api/users/register", {
        username: name,
        email,
        password,
      });

      alert("Registration successful!");

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setErrorMessage("");

      navigate("/login");
    } catch (error) {
      console.error("🔴 Error:", error.message, error.response?.data);
      setErrorMessage(error.response?.data?.message || "An error occurred during registration.");
    }
  };

  return (
    <>
      <Navbar variant="dark" expand="lg">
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

      <Container
        className="d-flex justify-content-center align-items-center mb-5"
        style={{ minHeight: "100vh", paddingTop: "50px" }}
      >
        <Form
          onSubmit={handleRegister}
          style={{
            width: "400px",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "8px",
            color: "black",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2 className="text-center text-dark">Create an Account</h2>

          {errorMessage && (
            <p className="text-danger text-center">{errorMessage}</p>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password (at least 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button
            variant="warning"
            type="submit"
            className="w-100"
            style={{ marginTop: "20px" }}
          >
            Create Account
          </Button>

          <div className="text-center mt-3">
            <a
              href="https://accounts.google.com/signup"
              target="_blank"
              rel="noreferrer"
              className="mx-2"
            >
              <FaGoogle size={30} color="#DB4437" />
            </a>
            <a
              href="https://www.facebook.com/r.php"
              target="_blank"
              rel="noreferrer"
              className="mx-2"
            >
              <FaFacebook size={30} color="#1877F2" />
            </a>
          </div>
        </Form>
      </Container>

      <footer className="text-center p-3 bg-dark text-light">
        &copy; 2025 MovieReview - All Rights Reserved
      </footer>
    </>
  );
};

export default Register;