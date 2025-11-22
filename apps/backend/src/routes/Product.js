import express from 'express';
import Product from '../models/productModel';
const router = express.Router();
const Products = Product;
router.get('products', async (req, res) => {
  try {
    const allProducts = await Products.find();
    res.status(200).json(allProducts);
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});
