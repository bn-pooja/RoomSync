
const User = require("../models/User");
const Listing = require("../models/Listing");

// Add listing to favorites
const addFavorite = async (req, res) => {
    try {
        const { listingId } = req.body;

        const listing = await Listing.findById(listingId);

        if (!listing) {
            return res.status(404).json({
                message: "Listing not found"
            });
        }

        const user = await User.findById(req.user);

        if (user.favorites.includes(listingId)) {
            return res.status(400).json({
                message: "Already added to favorites"
            });
        }

        user.favorites.push(listingId);
        await user.save();

        res.status(200).json({
            message: "Added to favorites successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get user's favorite listings
const getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.user)
            .populate("favorites");

        res.status(200).json({
            favorites: user.favorites
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Remove listing from favorites
const removeFavorite = async (req, res) => {
    try {
        const { listingId } = req.params;

        const user = await User.findById(req.user);

        user.favorites = user.favorites.filter(
            id => id.toString() !== listingId
        );

        await user.save();

        res.status(200).json({
            message: "Removed from favorites successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addFavorite,
    getFavorites,
    removeFavorite
};
