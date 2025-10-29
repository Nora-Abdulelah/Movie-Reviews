const Movie = require("../models/movieModel");

const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch movies", error: err.message });
  }
};

const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch movie details", error: err.message });
  }
};


const createMovie = (req, res) => {
  res.json({ message: "createMovie working" });
};

const updateMovie = (req, res) => {
  res.json({ message: "updateMovie working" });
};

const deleteMovie = (req, res) => {
  res.json({ message: "deleteMovie working" });
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};