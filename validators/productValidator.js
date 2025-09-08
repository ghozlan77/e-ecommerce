const { body } = require('express-validator');
const validatorMiddleware = require('./validatorMiddlewar');

exports.createProductValidator = [
  body('title')
    .notEmpty()
    .withMessage('Please enter product title')
    .isLength({ min: 3 })
    .withMessage('Title must be at least 3 characters'),

  body('price')
    .notEmpty()
    .withMessage('Please enter product price')
    .isFloat({ gt: 0 })
    .withMessage('Price must be a positive number'),

  body('description')
    .optional()
    .isLength({ max: 2000 })
    .withMessage('Description is too long (max 2000 characters)'),

  body('images')
    .optional()
    .isArray()
    .withMessage('Images must be an array of strings'),

  body('category')
    .optional()
    .isString()
    .withMessage('Category must be a string'),

  body('ratingAverage')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be between 0 and 5'),

  body('ratingCount')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Rating count must be a non-negative integer'),

  validatorMiddleware,
];

exports.updateProductValidator = [
  body('title')
    .optional()
    .isLength({ min: 3 })
    .withMessage('Title must be at least 3 characters'),

  body('price')
    .optional()
    .isFloat({ gt: 0 })
    .withMessage('Price must be a positive number'),

  body('description')
    .optional()
    .isLength({ max: 2000 })
    .withMessage('Description is too long (max 2000 characters)'),

  body('images')
    .optional()
    .isArray()
    .withMessage('Images must be an array of strings'),

  body('category')
    .optional()
    .isString()
    .withMessage('Category must be a string'),

  body('ratingAverage')
    .optional()
    .isFloat({ min: 0, max: 5 })
    .withMessage('Rating must be between 0 and 5'),

  body('ratingCount')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Rating count must be a non-negative integer'),

  validatorMiddleware,
];
