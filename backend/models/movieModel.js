const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  rating: Number,
  description: String,
  image: String,
  cast: [String],
}, { timestamps: true });

module.exports = mongoose.model("Movie", movieSchema);