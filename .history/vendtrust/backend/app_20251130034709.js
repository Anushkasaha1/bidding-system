const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend folder
app.use(express.static(path.join(__dirname, "../frontend")));

// Import routes
const bidRoutes = require("./src/routes/bidding.routes");
const offerRoutes = require("./src/routes/offer_route");
const negotiationRoutes = require("./src/routes/final_route");

// Use routes
app.use("/api/bids", bidRoutes);
app.use("/api/offer", offerRoutes);
app.use("/api/negotiation", negotiationRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("Server Started Successfully");
});

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});