// Simple auth middleware placeholder
module.exports = (req, res, next) => {
  // Mock user for development
  req.user = {
    user_id: "demo-user-123",
    trust_score: 720
  };
  next();
};