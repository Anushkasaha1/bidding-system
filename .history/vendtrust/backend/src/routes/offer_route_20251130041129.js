const express = require("express");
const router = express.Router();

const offerController = require("../controllers/offerController");
const auth = require("../middlewares/authMiddleware");

// --------------------------------------
// INVESTOR CREATES AN OFFER FOR A BID
// --------------------------------------
router.post("/create", auth, offerController.createOffer);

// --------------------------------------
// BORROWER SEES ALL OFFERS FOR A BID
// --------------------------------------
router.get("/bid/:bid_id", auth, offerController.getOffersForBid);

// --------------------------------------
// INVESTOR SEES ALL OFFERS THEY HAVE MADE (optional)
// --------------------------------------
router.get("/my", auth, offerController.getInvestorOffers);

module.exports = router;
