import React, { useState } from "react";
import axios from "axios";
import { Navbar, Nav, Container, Form, Button, Modal } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaFacebook } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showReset, setShowReset] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [resetMessage, setResetMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/users/login", { email, password });
      localStorage.setItem("token", response.data.token);
      navigate("/exploremovies");
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Login failed.");
    }
  };

  const handlePasswordReset = async () => {
    if (newPassword.length < 8) {
      setResetMessage("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setResetMessage("Passwords do not match.");
      return;
    }

    try {
      await axios.put("/api/users/reset-password", {
        email,
        newPassword,
      });
      setResetMessage("Password updated successfully. Try logging in.");
      setShowReset(false);
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (err) {
      setResetMessage("Error updating password. Make sure your email is correct.");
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

      <Container className="d-flex justify-content-center align-items-center" style={{ height: "80vh" }}>
        <Form onSubmit={handleLogin} style={{ width: "400px", backgroundColor: "#fff", padding: "20px", borderRadius: "8px", color: "black" }}>
          <h2 className="text-center text-dark">Login</h2>

          {errorMessage && <p className="text-danger text-center">{errorMessage}</p>}

          <Form.Group className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required />
          </Form.Group>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <small>
              Forgot your password?{" "}
              <span
                style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
                onClick={() => setShowReset(true)}
              >
                Reset it
              </span>
            </small>
          </div>

          <Button variant="warning" type="submit" className="w-100">Login</Button>

          <div className="text-center mt-3">
            <a href="https://accounts.google.com/signin" target="_blank" rel="noreferrer" className="mx-2">
              <FaGoogle size={30} color="#DB4437" />
            </a>
            <a href="https://www.facebook.com/login" target="_blank" rel="noreferrer" className="mx-2">
              <FaFacebook size={30} color="#1877F2" />
            </a>
          </div>
        </Form>
      </Container>

      {/* Reset Password Modal */}
      <Modal show={showReset} onHide={() => setShowReset(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Reset Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>New Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Confirm New Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Confirm new password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
              />
            </Form.Group>

            {resetMessage && <p className="text-danger">{resetMessage}</p>}

            <Button variant="primary" onClick={handlePasswordReset}>
              Update Password
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      <footer className="text-center p-3 bg-dark text-light">
        &copy; 2025 MovieReview - All Rights Reserved
      </footer>
    </>
  );
};

export default Login;