const Bid = require("../../models/Bid");
const Offer = require("../../models/offer");
const express=require("express");
const app=express();
app.use(express.json());//moddlewares

exports.acceptOffer = async (req, res) => {
  try {
    const { bid_id, offer_id } = req.body;
    const borrower_id = req.user.user_id;

    // Check bid existence
    const bid = await Bid.findById(bid_id);
    if (!bid) return res.status(404).json({ message: "Bid not found" });

    // Check borrower ownership
    if (bid.borrower_id !== borrower_id) {
      return res.status(401).json({ message: "Not your bid!" });
    }

    // Mark chosen offer as "accepted"
    await Offer.markAccepted(offer_id);

    // Mark all other offers as rejected
    await Offer.rejectOthers(bid_id, offer_id);

    // Update bid status
    await Bid.updateStatus(bid_id, "funded");

    // Set highest accepted offer
    await Bid.updateBestOffer(bid_id, offer_id);

    res.json({
      message: "Offer accepted. Bidding successful!",
      bid_id,
      offer_id
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
