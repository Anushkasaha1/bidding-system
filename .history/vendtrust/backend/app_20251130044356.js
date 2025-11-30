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