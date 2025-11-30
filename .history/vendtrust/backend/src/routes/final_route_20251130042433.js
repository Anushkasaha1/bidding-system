const express = require("express");
const router = express.Router();

const {acceptOffer } = require("../controllers/final_route");
const auth = require("../middlewares/authMiddleware");


router.post("/accept", auth, negotiationController.acceptOffer);

module.exports = router;
