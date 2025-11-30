const express = require("express");
const router = express.Router();

const bidController = require("../controllers/bidController");
const auth = require("../middlewares/authMiddleware");

// -----------------------------
// BORROWER CREATES A BID
// -----------------------------
router.post("/create", auth, bidController.createBid);

// -----------------------------
// GET ALL OPEN BIDS (investor view)
// -----------------------------
router.get("/all", auth, bidController.getAllBids);

// -----------------------------
// GET SINGLE BID BY ID (optional)
// -----------------------------
router.get("/:bid_id", auth, bidController.getBidById);

module.exports = router;

