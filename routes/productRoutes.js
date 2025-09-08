const express = require('express');
const {
  createProductValidator,
  updateProductValidator,
} = require('../validators/productValidator');
const productController = require('./../controllers/productController');

const router = express.Router();

router
  .route('/')
  // .get(authController.protect, productController.getAllProducts)
  .get(productController.getAllProducts)
  .post(createProductValidator,productController.createProduct);

router
  .route('/:id')
  .get(productController.getProduct)
  .patch(updateProductValidator,productController.updateProduct)
  .delete(productController.deleteProduct);

router.patch('/rate/:id', productController.updateProductRating);

module.exports = router