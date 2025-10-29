const express = require("express");
const router = express.Router();
const Watchlist = require("../models/Watchlist");
const verifyToken = require("../middleware/verifyToken");

// Add movie to watchlist
router.post("/:movieId", verifyToken, async (req, res) => {
  try {
    const exists = await Watchlist.findOne({ user: req.user.id, movie: req.params.movieId });
    if (exists) return res.status(400).json({ message: "Already in watchlist." });

    const item = new Watchlist({ user: req.user.id, movie: req.params.movieId });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: "Failed to add to watchlist.", error: err.message });
  }
});

// Fetch watchlist
router.get("/mywatchlist", verifyToken, async (req, res) => {
  try {
    const list = await Watchlist.find({ user: req.user.id }).populate("movie", "title image");
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch watchlist.", error: err.message });
  }
});

// Remove from watchlist
router.delete("/:movieId", verifyToken, async (req, res) => {
  try {
    await Watchlist.findOneAndDelete({ user: req.user.id, movie: req.params.movieId });
    res.json({ message: "Removed from watchlist." });
  } catch (err) {
    res.status(500).json({ message: "Failed to remove from watchlist.", error: err.message });
  }
});

module.exports = router;