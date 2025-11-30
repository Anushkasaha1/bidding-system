const Bid = require("../../models/Bid");
const express=require("express");
const app=express();
app.use(express.json());//moddlewares

exports.createBid = async (req, res) => {
  try {
    const { amount, purpose } = req.body;
    const borrower_id = req.user.user_id;

    if (!amount || !purpose) {
      return res.status(400).json({ message: "Amount & Purpose required" });
    }

    const trust = req.user.trust_score;

    if (trust < 700) {
      return res.status(403).json({ message: "Trust score too low to create bid" });
    }

    const result = await Bid.create({
      user_id,
      amount,
      purpose,
      trust_score_at_creation: trust
    });

    res.status(201).json({
      message: "Bid created successfully",
      bid_id: result.insertId
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getAllBids = async (req, res) => {
  try {
    const bids = await Bid.getOpenBids();
    res.json(bids);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
