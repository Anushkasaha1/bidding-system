const express = require("express");
const router = express.Router();

const {} = require("../controllers/final");
const auth = require("../middlewares/authMiddleware");


router.post("/accept", auth, negotiationController.acceptOffer);

module.exports = router;
