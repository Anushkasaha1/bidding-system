const express = require("express");
const router = express.Router();

const {createBid} = require("../controllers/bidController");
const auth = require("../middlewares/authMiddleware");
const {getAllBids} = require("../controllers/bidController");


router.post("/create", auth, bidController.createBid);


router.get("/all", auth, bidController.getAllBids);


router.get("/:bid_id", auth, bidController.getBidById);

module.exports = router;

