const express = require('express');
const router = express.Router();
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router
    .route('/')
    .get(getProducts)
    .post(protect, admin, upload.array('images', 8), createProduct); // Max 8 images

router
    .route('/:id')
    .get(getProductById)
    .put(protect, admin, upload.array('images', 8), updateProduct)
    .delete(protect, admin, deleteProduct);

module.exports = router;
