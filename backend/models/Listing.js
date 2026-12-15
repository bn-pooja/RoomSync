
const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    rent: {
        type: Number,
        required: true
    },
    propertyType: {
        type: String,
        enum: ["Apartment", "PG", "Hostel", "House"],
        required: true
    },
    availableRooms: {
        type: Number,
        required: true
    },
    amenities: {
        type: [String]
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Listing", listingSchema);
