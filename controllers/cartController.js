const Cart = require('../models/cartModel');
const User = require('../models/userModel');
const Product = require('../models/productModel');
const AppError = require('../utils/AppError');
const asyncHandler =require('express-async-handler');

exports.addCart= asyncHandler(async(req,res,next)=>{

    
    const { userId, productId, quantity} =req.body;
    const cart =await Cart.findOne({userId,productId})
    if (cart) {
        cart.quantity+=quantity;
       await cart.save();
        
    return res.status(200).json({
      status: 'success',
      data: {
        cartItem: cart,
      },
    });
    }
    
    const product = await Product.findById(productId);
    
    if (!product) {
        return next(new AppError('Invalid product ID, product not found', 404));
    }
    
    const newCart = await Cart.create({ userId, productId, quantity });

  res.status(201).json({
    status: 'success',
    data: {
      newCart,
    },
  });


});
exports.getCartItems = asyncHandler(async (req, res, next) => {
  const { userId } = req.params; 

  const cartItems = await Cart.find({ userId }).populate('productId');

  res.status(200).json({
    status: 'success',
    results: cartItems.length,
    data: {
      cartItems,
    },
  });
});

exports.updateCartItem = asyncHandler(async (req, res, next) => {
  const { id } = req.params; 
  const { quantity } = req.body;

  if (quantity <= 0) {
    return next(new AppError('Quantity must be greater than 0', 400));
  }

  const cartItem = await Cart.findByIdAndUpdate(id,{ quantity },{ 
    new: true,
    runValidators: true
 })
 .populate('productId');

  if (!cartItem) {
    return next(new AppError('No cart item found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: {
      cartItem,
    },
  });
});

exports.removeCartItem = asyncHandler(async (req, res, next) => {
  const { id } = req.params; 
  const cartItem = await Cart.findByIdAndDelete(id);

  if (!cartItem) {
    return next(new AppError('No cart item found with that ID', 404));
  }

  res.status(204).json({
    status: 'success',
    data: null,
  });
});