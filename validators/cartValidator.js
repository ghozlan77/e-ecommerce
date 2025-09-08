const { body, param } = require('express-validator');
const validatorMiddleware = require('./validatorMiddlewar');

exports.addCartItemValidator = [
  body('userId')
    .notEmpty()
    .withMessage('Cart must belong to a user')
    .isMongoId()
    .withMessage('Invalid user ID'),

  body('productId')
    .notEmpty()
    .withMessage('Cart must have a product')
    .isMongoId()
    .withMessage('Invalid product ID'),

  body('quantity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),

  validatorMiddleware,
];

exports.updateCartItemValidator = [
  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),

  validatorMiddleware,
];
exports.removeCartItemValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid Cart Item ID'),

  validatorMiddleware,
];
