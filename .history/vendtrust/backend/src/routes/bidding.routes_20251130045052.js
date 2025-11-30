// const express = require("express");
// const router = express.Router();

// const {createBid} = require("../controllers/bidController");
// const auth = require("../middlewares/authMiddleware");
// const {getAllBids} = require("../controllers/bidController");


// router.post("/create", auth, createBid);


// router.get("/all", auth, getAllBids);


// router.get("/:bid_id", auth, getBidById);

// module.exports = router;
// const express = require("express");
// const router = express.Router();

// const auth = require("../middlewares/authMiddleware");
// const {
//   createBid,
//   getAllBids,
//   getBidById,
// } = require("../controllers/bidController");

// // CREATE BID
// router.post("/create", auth, createBid);

// // GET ALL BIDS
// router.get("/all", auth, getAllBids);

// // GET BID BY ID
// router.get("/:bid_id", auth, getBidById);

// module.exports = router;

const express = require("express");
const router = express.Router();

// Controller functions
const { createBid, getAllBids, getBidById } = require("../controllers/bidController");

// Routes
router.post("/create", createBid);
router.get("/all", getAllBids);
router.get("/:bid_id", getBidById);

module.exports = router;


