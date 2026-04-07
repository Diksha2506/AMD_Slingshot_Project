const { body, validationResult } = require('express-validator');

exports.validateMealLog = [
  body('foodName').notEmpty().withMessage('Food name is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
