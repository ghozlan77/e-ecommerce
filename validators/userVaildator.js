const {body}=require('express-validator')
const validatorMiddleware = require('./validatorMiddlewar');
const User =require('../models/userModel');

exports.createUserValidator = [
  body('name')
    .notEmpty()
    .withMessage('Please enter your name'),

  body('email')
    .notEmpty()
    .withMessage('Please enter your email')
    .isEmail()
    .withMessage('Please enter a valid email'),

  body('photo')
    .optional()
    .isString()
    .withMessage('Photo must be a string (URL, filename, etc.)'),

  body('role')
    .optional()
    .isIn(['user', 'admin'])
    .withMessage('Role must be either user or admin'),

  body('password')
    .notEmpty()
    .withMessage('Please enter your password')
    .isLength({ min: 8 })
    .withMessage('Password cannot be less than 8 characters'),

  validatorMiddleware,
];
exports.updateUserValidator = [
  body('name')
    .optional()
    .isLength({ min: 3 })
    .withMessage('Name must be at least 3 characters'),

  body('email')
    .optional()
    .isEmail()
    .withMessage('Please enter a valid email'),

  body('photo')
    .optional()
    .isString()
    .withMessage('Photo must be a string'),

  body('role')
    .optional()
    .isIn(['user', 'admin'])
    .withMessage('Role must be either user or admin'),

  body('password').not().exists().withMessage('Password cannot be updated here'),

  validatorMiddleware,
];





