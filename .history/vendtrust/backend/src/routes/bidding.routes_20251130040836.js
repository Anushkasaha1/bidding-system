const express = require("express");
const router = express.Router();

const {bidController} = require("../controllers/bidController");
const auth = require("../middlewares/authMiddleware");


router.post("/create", auth, bidController.createBid);


router.get("/all", auth, bidController.getAllBids);


router.get("/:bid_id", auth, bidController.getBidById);

module.exports = router;

