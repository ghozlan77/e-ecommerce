const express = require('express');
const userController = require('../controllers/userController');
const authController = require('../controllers/authController');

const {
  createUserValidator,
  updateUserValidator,
} = require('../validators/userVaildator');

const {
  signupValidator,
  loginValidator,
  forgotPasswordValidator,
  updatePasswordValidator,
} = require('../validators/authValidator');


const router = express.Router();

router.post('/signup', signupValidator, authController.signup);
router.post('/login', loginValidator, authController.login);
router.post('/forgotPassword', forgotPasswordValidator, authController.forgotPassword);
router.post(
  '/updatePassword',
  authController.protect,
  updatePasswordValidator,
  authController.updatePassword
);

router
  .route('/')
  .get(authController.protect, authController.restrictTo('admin'),userController.getAllUsers)
  .post(createUserValidator,userController.createUser);

router
  .route('/:id')
  .get(userController.getUser)
  .patch(updateUserValidator,userController.updateUser)
  .delete( userController.deleteUser)
    

module.exports = router;