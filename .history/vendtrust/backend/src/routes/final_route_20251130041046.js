const express = require("express");
const router = express.Router();

const negotiationController = require("../controllers/negotiationController");
const auth = require("../middlewares/authMiddleware");

// --------------------------------------
// BORROWER ACCEPTS THE FINAL OFFER
// --------------------------------------
router.post("/accept", auth, negotiationController.acceptOffer);

module.exports = router;
