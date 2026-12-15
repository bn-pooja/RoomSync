
const Enquiry = require("../models/Enquiry");
const Listing = require("../models/Listing");

// Send an enquiry to property owner
const sendEnquiry = async (req, res) => {
    try {
        const { listingId, message } = req.body;

        const listing = await Listing.findById(listingId);

        if (!listing) {
            return res.status(404).json({
                message: "Listing not found"
            });
        }

        if (listing.owner.toString() === req.user.toString()) {
            return res.status(400).json({
                message: "You cannot enquire about your own listing"
            });
        }

        const enquiry = await Enquiry.create({
            sender: req.user,
            receiver: listing.owner,
            listing: listingId,
            message
        });

        res.status(201).json({
            message: "Enquiry sent successfully",
            enquiry
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// View enquiries sent by logged-in user
const getMyEnquiries = async (req, res) => {
    try {
        const enquiries = await Enquiry.find({
            sender: req.user
        })
        .populate("receiver", "name email")
        .populate("listing", "title location rent");

        res.status(200).json({ enquiries });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// View enquiries received by property owner
const getReceivedEnquiries = async (req, res) => {
    try {
        const enquiries = await Enquiry.find({
            receiver: req.user
        })
        .populate("sender", "name email")
        .populate("listing", "title location rent");

        res.status(200).json({ enquiries });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const updateEnquiryStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Accepted or Rejected"
            });
        }

        const enquiry = await Enquiry.findById(req.params.id);

        if (!enquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        if (enquiry.receiver.toString() !== req.user.toString()) {
            return res.status(403).json({
                message: "Not authorized to update this enquiry"
            });
        }

        enquiry.status = status;
        await enquiry.save();

        res.status(200).json({
            message: "Enquiry status updated successfully",
            enquiry
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    sendEnquiry,
    getMyEnquiries,
    getReceivedEnquiries,
    updateEnquiryStatus
};
