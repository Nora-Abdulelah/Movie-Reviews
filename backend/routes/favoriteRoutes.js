const express = require("express");
const router = express.Router();
const Favorite = require("../models/Favorite");
const verifyToken = require("../middleware/verifyToken");

// Add movie to favorites
router.post("/:movieId", verifyToken, async (req, res) => {
  try {
    const existing = await Favorite.findOne({ user: req.user.id, movie: req.params.movieId });
    if (existing) return res.status(400).json({ message: "Already in favorites." });

    const fav = new Favorite({ user: req.user.id, movie: req.params.movieId });
    await fav.save();
    res.status(201).json(fav);
  } catch (err) {
    res.status(500).json({ message: "Failed to add favorite.", error: err.message });
  }
});

// Fetch user's favorite movies
router.get("/myfavorites", verifyToken, async (req, res) => {
  try {
    const favs = await Favorite.find({ user: req.user.id }).populate("movie", "title image");
    res.json(favs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch favorites.", error: err.message });
  }
});

// Remove from favorites
router.delete("/:movieId", verifyToken, async (req, res) => {
  try {
    await Favorite.findOneAndDelete({ user: req.user.id, movie: req.params.movieId });
    res.json({ message: "Removed from favorites." });
  } catch (err) {
    res.status(500).json({ message: "Failed to remove favorite.", error: err.message });
  }
});

module.exports = router;