const Bid = require("../../models/Bid");

exports.createBid = async (req, res) => {
  try {
    const { amount, purpose } = req.body;
    const user_id = req.user?.user_id;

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
exports.getBidById = async (req, res) => {
  try {
    const { bid_id } = req.params;
    const bid = await Bid.findById(bid_id);
    if (!bid) {
      return res.status(404).json({ message: "Bid not found" });
    }
    res.json(bid);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
