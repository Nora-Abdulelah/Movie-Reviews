const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./db");

// Routes
const userRoutes = require("./routes/userRoutes");
const movieRoutes = require("./routes/movieRoutes");
const favoriteRoutes = require("./routes/favoriteRoutes");
const watchlistRoutes = require("./routes/watchlistRoutes");

// Models
const Movie = require("./models/movieModel"); // Import the model to enable adding movies
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Endpoints
app.use("/api/users", userRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/watchlist", watchlistRoutes);

// Server
const PORT = process.env.PORT || 5000;

const reviewRoutes = require("./routes/reviewRoutes");
app.use("/api/reviews", reviewRoutes);

app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);

// Insert initial movies if the database is empty
  const existing = await Movie.find();
  if (existing.length === 0) {
    await Movie.insertMany([
      {
        title: "Lilo & Stitch",
        genre: "Sci-Fi, Comedy, Family",
        rating: 6.9,
        description: "A lonely Hawaiian girl befriends a runaway alien, helping to mend her fragmented family.",
        image: "https://m.media-amazon.com/images/M/MV5BOWNhMTI2OWItYTFjYy00ZmQ2LThjYWEtOWY4MmI5NjA0MjU2XkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Maia Kealoha", "Sydney Agudong", "Chris Sanders", "Zach Galifianakis", "Billy Magnussen"]
      },
      {
        title: "Barbie",
        genre: "Fantasy, Comedy, Adventure",
        rating: 6.8,
        description: "Barbie and Ken leave Barbieland and explore the real world, discovering identity, purpose, and patriarchy.",
        image: "https://m.media-amazon.com/images/M/MV5BZWU4ZTgyOGMtNzBiYS00MmM1LTgxYzUtNWI2MDQwNzcxYTdmXkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Margot Robbie", "Ryan Gosling", "America Ferrera", "Kate McKinnon", "Will Ferrell"]
      },
      {
        title: "Avengers: Endgame",
        genre: "Action, Sci-Fi, Superhero",
        rating: 8.4,
        description: "The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
        image: "https://m.media-amazon.com/images/M/MV5BZGM5MTFlYTMtMGU4NC00YzUzLThhY2UtM2IxZGI5MTlhYWZkXkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Robert Downey Jr.", "Chris Evans", "Scarlett Johansson", "Mark Ruffalo", "Chris Hemsworth"]
      },
      {
        title: "Coco",
        genre: "Animation, Family, Fantasy",
        rating: 8.4,
        description: "Aspiring musician Miguel enters the Land of the Dead to find his great-great-grandfather and uncover his family's history.",
        image: "https://m.media-amazon.com/images/M/MV5BOGY5ZTkzZTctZDAzZC00YzBiLTkzMDktNDNkODc0NDYwMjdiXkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Anthony Gonzalez", "Gael García Bernal", "Benjamin Bratt", "Alanna Ubach", "Renée Victor"]
      },
      {
        title: "Titanic",
        genre: "Romance, Drama, Historical",
        rating: 7.9,
        description: "A young couple from different social classes fall in love aboard the ill-fated RMS Titanic.",
        image: "https://m.media-amazon.com/images/M/MV5BZDY2OTMyN2QtMmUyZC00ZmMyLTk3ODUtMzUyNGNlZDhhODMwXkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Leonardo DiCaprio", "Kate Winslet", "Billy Zane", "Kathy Bates", "Frances Fisher"]
      },
      {
        title: "Joker",
        genre: "Drama, Thriller, Psychological",
        rating: 8.3,
        description: "Arthur Fleck, a failed comedian, descends into madness and becomes the infamous Joker in Gotham City.",
        image: "https://m.media-amazon.com/images/M/MV5BZGVmNDNmY2MtMTJmMC00ZmM5LWEyNTYtY2E4NTFlY2NiYjRkXkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz", "Frances Conroy", "Brett Cullen"]
      },
      {
        title: "Sherlock Holmes",
        genre: "Mystery, Action, Crime",
        rating: 7.6,
        description: "Detective Sherlock Holmes and Dr. Watson battle a dark conspiracy threatening all of England.",
        image: "https://m.media-amazon.com/images/M/MV5BMTRlYzBiZDItYjg2Mi00NTM2LTgzODYtY2VhNTJkZjk0ODQwXkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Robert Downey Jr.", "Jude Law", "Rachel McAdams", "Mark Strong", "Eddie Marsan"]
      },
      {
        title: "Wednesday",
        genre: "Mystery, Fantasy, Teen Drama",
        rating: 8.0,
        description: "Wednesday Addams navigates life at Nevermore Academy while solving a supernatural mystery tied to her family's past.",
        image: "https://m.media-amazon.com/images/M/MV5BM2YyMGJkM2ItNTU0Ni00MThhLWIzY2UtMTRjOWY4ODUzZjNlXkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Jenna Ortega", "Emma Myers", "Catherine Zeta-Jones", "Luis Guzmán", "Gwendoline Christie"]
      },
      {
        title: "The Crown",
        genre: "Historical Drama, Biography",
        rating: 8.6,
        description: "A dramatized history of the reign of Queen Elizabeth II and the political and personal events that shaped the monarchy.",
        image: "https://m.media-amazon.com/images/M/MV5BM2QxZmE4MmYtMjZiNS00ZTI3LTkyN2ItYmI0ZmNiMTdiMDY1XkEyXkFqcGc@._V1_QL75_UX1230_.jpg",
        cast: ["Claire Foy", "Olivia Colman", "Imelda Staunton", "Matt Smith", "Tobias Menzies"]
      }
    ]);

console.log("🎉 Default movie entries have been seeded into the database");
  }
});