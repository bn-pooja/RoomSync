const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    sendEnquiry,
    getMyEnquiries,
    getReceivedEnquiries,
    updateEnquiryStatus
} = require("../controllers/enquiryController");

router.post("/", protect, sendEnquiry);
router.get("/sent", protect, getMyEnquiries);
router.get("/received", protect, getReceivedEnquiries);
router.patch("/:id/status", protect, updateEnquiryStatus);

module.exports = router;