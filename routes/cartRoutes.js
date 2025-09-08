const express = require('express');
const {
  addCartItemValidator,
  updateCartItemValidator,
  removeCartItemValidator,
} = require('../validators/cartValidator');
const {
  addCart,
  getCartItems,
  updateCartItem,
  removeCartItem,
} = require('../controllers/cartController');

const router = express.Router();

router.post('/',addCartItemValidator, addCart);

router.get('/:userId', getCartItems);


router
  .route('/:id')
  .patch( updateCartItemValidator,updateCartItem)
  .delete(removeCartItemValidator,removeCartItem)
  

module.exports = router;
