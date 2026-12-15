
const Listing = require("../models/Listing");

// Create a new accommodation listing
const createListing = async (req, res) => {
    try {
        const {
            title,
            description,
            location,
            rent,
            propertyType,
            availableRooms,
            amenities
        } = req.body;

        const listing = await Listing.create({
            title,
            description,
            location,
            rent,
            propertyType,
            availableRooms,
            amenities,
            owner: req.user
        });

        res.status(201).json({
            message: "Listing created successfully",
            listing
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all accommodation listings

const getListings = async (req, res) => {
    try {
        const { location, minRent, maxRent, propertyType } = req.query;

        let filter = {};

        if (location) {
            filter.location = {
                $regex: location,
                $options: "i"
            };
        }

        if (minRent || maxRent) {
            filter.rent = {};

            if (minRent) {
                filter.rent.$gte = Number(minRent);
            }

            if (maxRent) {
                filter.rent.$lte = Number(maxRent);
            }
        }

        if (propertyType) {
            filter.propertyType = propertyType;
        }

        const listings = await Listing.find(filter)
            .populate("owner", "name email");

        res.status(200).json({
            count: listings.length,
            listings
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const updateListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                message: "Listing not found"
            });
        }

        if (listing.owner.toString() !== req.user.toString()) {
            return res.status(403).json({
                message: "Not authorized to update this listing"
            });
        }

        const updatedListing = await Listing.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: "Listing updated successfully",
            listing: updatedListing
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



const deleteListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                message: "Listing not found"
            });
        }

        if (listing.owner.toString() !== req.user.toString()) {
            return res.status(403).json({
                message: "Not authorized to delete this listing"
            });
        }

        await listing.deleteOne();

        res.status(200).json({
            message: "Listing deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createListing,
    getListings,
    updateListing,
    deleteListing
};




module.exports = {
    createListing,
    getListings,
    updateListing,
    deleteListing
};
