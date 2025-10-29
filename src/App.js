import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Register from "./Components/Register";
import ExploreMovies from "./Components/ExploreMovies";
import UserProfile from "./Components/UserProfile"; 
import MovieDetails from "./Components/MovieDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/exploremovies" element={<ExploreMovies />} />
        <Route path="/userprofile" element={<UserProfile />} />
        <Route path="/moviedetails/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
}

export default App;