const express = require("express");
const router = express.Router();

const offerController = require("../controllers/offerController");
const auth = require("../middlewares/authMiddleware");

router.post("/create", auth, offerController.createOffer);


router.get("/bid/:bid_id", auth, offerController.getOffersForBid);


router.get("/my", auth, offerController.getInvestorOffers);

module.exports = router;
