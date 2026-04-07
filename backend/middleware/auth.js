const jwt = require('jsonwebtoken');

// Simple mock auth for Phase 1
module.exports = (req, res, next) => {
  // Skipping actual token verification for Phase 1 (MVP)
  // We'll add standard JWT logic later
  req.user = { id: 'mockUserId' };
  next();
};
