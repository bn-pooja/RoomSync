
const express = require("express");
const router = express.Router();

const {
    addFavorite,
    getFavorites,
    removeFavorite
} = require("../controllers/favoriteController");

const protect = require("../middleware/authMiddleware");

// Add to favorites
router.post("/", protect, addFavorite);

// View favorites
router.get("/", protect, getFavorites);

// Remove from favorites
router.delete("/:listingId", protect, removeFavorite);

module.exports = router;
