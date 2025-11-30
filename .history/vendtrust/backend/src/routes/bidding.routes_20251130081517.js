const express = require("express");
const router = express.Router();

const { createBid, getAllBids, getBidById } = require("../controllers/bidController");

router.post("/create", createBid);
router.post("/", createBid); // Alternative endpoint
router.get("/all", getAllBids);
router.get("/open", getAllBids); // Alternative endpoint
router.get("/:bid_id", getBidById);

module.exports = router;