const express = require("express");
const router = express.Router();
const Review = require("../models/Review");
const verifyToken = require("../middleware/verifyToken");

// Fetch user's reviews (for profile)
router.get("/myreviews", verifyToken, async (req, res) => {
  try {
    const rawReviews = await Review.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .populate({
        path: "movie",
        select: "title",
        strictPopulate: false // Prevents crash if the movie is deleted
      });

    const formatted = rawReviews.map((r) => ({
      _id: r._id,
      rating: r.rating,
      comment: r.comment,
      movieTitle:
        r.movie && typeof r.movie === "object" && r.movie.title
          ? r.movie.title
          : "🎬 Unknown"
    }));

    res.json(formatted);
  } catch (err) {
    console.error("❌ /myreviews error:", err);
    res.status(500).json({
      message: "Error fetching your reviews.",
      error: err.message
    });
  }
});

// Create a new review
router.post("/:movieId", verifyToken, async (req, res) => {
  const { rating, comment } = req.body;

  if (!rating || !comment || comment.trim() === "") {
    return res.status(400).json({ message: "Rating and comment are required." });
  }

  try {
    const newReview = new Review({
      user: req.user.id,
      username: req.user.username,
      movie: req.params.movieId,
      rating,
      comment: comment.trim()
    });

    await newReview.save();
    res.status(201).json(newReview);
  } catch (err) {
    console.error("❌ Error saving review:", err.message);
    res.status(500).json({ message: "Failed to save review.", error: err.message });
  }
});

// Fetch reviews for a specific movie
router.get("/:movieId", async (req, res) => {
  try {
    const reviews = await Review.find({ movie: req.params.movieId })
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    console.error("❌ Error fetching reviews for movie:", err.message);
    res.status(500).json({ message: "Failed to fetch reviews.", error: err.message });
  }
});

// Delete review (allowed only for its owner)
router.delete("/:reviewId", verifyToken, async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ message: "Review not found." });

    if (review.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "You are not authorized to delete this review." });
    }

    await review.deleteOne();
    res.json({ message: "Review deleted successfully." });
  } catch (err) {
    console.error("❌ Error deleting review:", err.message);
    res.status(500).json({ message: "Failed to delete review.", error: err.message });
  }
});

module.exports = router;