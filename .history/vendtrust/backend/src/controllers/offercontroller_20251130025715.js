const Offer = require("../../models/offer");
const Bid = require("../../models/Bid");
const express=require("express");
const app=express();
app.use(express.json());//moddlewares

exports.createOffer = async (req, res) => {
  try {
    const { bid_id, interest_rate, duration_months, repayment_amount } = req.body;
    const investor_id = req.user.user_id;

    if (!bid_id || !interest_rate || !duration_months || !repayment_amount) {
      return res.status(400).json({ message: "All fields required" });
    }

    const bid = await Bid.findById(bid_id);
    if (!bid) return res.status(404).json({ message: "Bid not found" });

    const result = await Offer.create({
      bid_id,
      investor_id,
      interest_rate,
      duration_months,
      repayment_amount
    });

    res.status(201).json({
      message: "Offer sent to borrower",
      offer_id: result.insertId
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Borrower sees proposals
exports.getOffersForBid = async (req, res) => {
  try {
    const { bid_id } = req.params;
    const offers = await Offer.getOffersByBid(bid_id);
    res.json(offers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
