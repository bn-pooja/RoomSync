
const express = require("express");
const router = express.Router();

const {
    createListing,
    getListings,
    updateListing,
    deleteListing
} = require("../controllers/listingController");

const protect = require("../middleware/authMiddleware");

// Create accommodation
router.post("/", protect, createListing);

// Get all accommodations
router.get("/", getListings);

// Update accommodation
router.put("/:id", protect, updateListing);

// Delete accommodation
router.delete("/:id", protect, deleteListing);

module.exports = router;
