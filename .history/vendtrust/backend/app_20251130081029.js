// const express = require("express");
// const app = express();
// const cors = require("cors");
// const path = require("path");

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Serve frontend folder
// app.use(express.static(path.join(__dirname, "../frontend")));
// //app.use("/api/bids", require("./routes/bidding.routes"));

// // Root route
// app.get("/", (req, res) => {
//   res.send("Server Started Successfully");
// });

// // Server
// app.listen(8080, () => {
//   console.log("Server running on port 3000");
// });
const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// FIXED ROUTES
const bidRoutes = require("./routes/bidding.routes");
app.use("/api/bids", bidRoutes);
const offerRoutes = require("./routes/offerRoutes");
const finalRoutes = require("./routes/final_route");
app.use("/api/offers", offerRoutes);
app.use("/api/final", finalRoutes);

// OPTIONAL (only if needed)
// app.get("/api/me", (req, res) => {
//   res.json({ message: "User profile route" });
// });
app.get("/api/me", (req, res) => {
  res.json({ 
    user_id: "u-123", 
    name: "Demo User", 
    role: "investor",
    trust_score: 720,
    available: 50000
  });
});
app.get("/api/dashboard", (req, res) => {
  res.json({
    last_updated: new Date().toISOString(),
    activity: Array.from({length:14}).map((_,i)=>({day: i, value: Math.floor(Math.random()*10)})),
    repayments: [],
    recent: [],
    total_invested: 100000,
    active_loans: []
  });
});
app.get("/api/bids/open", async (req, res) => {
  try {
    const bids = await require("./models/Bid").getOpenBids();
    res.json(bids);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get("/api/bids/:bidId/participants", (req, res) => {
  res.json([]);
});
app.get("/api/loans", (req, res) => {
  res.json([
    { id: 'L1', borrower_name: 'Jyoti Tea Stall', amount: 20000, current_funded_amount: 5000, rewardable: true },
    { id: 'L2', borrower_name: 'Ram Provision', amount: 15000, current_funded_amount: 10000, rewardable: false }
  ]);
});
app.get("/api/loans/:loanId/bid-info", (req, res) => {
  res.json({
    user_trust: 68,
    user_available: 50000,
    max_bid: 2000,
    min_bid: 100
  });
});
app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
