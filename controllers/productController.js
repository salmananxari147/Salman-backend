const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const keyword = req.query.keyword
            ? {
                name: {
                    $regex: req.query.keyword,
                    $options: 'i',
                },
            }
            : {};

        const category = req.query.category ? { category: req.query.category } : {};
        const showOnHome = req.query.showOnHome === 'true' ? { showOnHome: true } : {};
        const isFeatured = req.query.isFeatured === 'true' ? { isFeatured: true } : {};

        const products = await Product.find({ ...keyword, ...category, ...showOnHome, ...isFeatured }).populate(
            'category',
            'name'
        );
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate(
            'category',
            'name'
        );

        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            fabricDetails,
            basePricePerGaz,
            discountPrice,
            category,
            countInStock,
            inStock,
            isFeatured,
            showOnHome,
        } = req.body;

        // Handle uploaded images
        let images = [];
        if (req.files && req.files.length > 0) {
            images = req.files.map((file) => `/uploads/${file.filename}`);
        }

        if (images.length === 0) {
            return res.status(400).json({ message: 'Please upload at least one image' });
        }

        const product = new Product({
            name,
            description,
            fabricDetails,
            basePricePerGaz,
            discountPrice: discountPrice || 0,
            category,
            images,
            countInStock: countInStock || 0,
            inStock: inStock === 'true' || inStock === true,
            isFeatured: isFeatured === 'true' || isFeatured === true,
            showOnHome: showOnHome === 'true' || showOnHome === true,
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            fabricDetails,
            basePricePerGaz,
            discountPrice,
            category,
            countInStock,
            inStock,
            isFeatured,
            showOnHome,
        } = req.body;

        const product = await Product.findById(req.params.id);

        if (product) {
            product.name = name || product.name;
            product.description = description || product.description;
            product.fabricDetails = fabricDetails || product.fabricDetails;
            product.basePricePerGaz = basePricePerGaz || product.basePricePerGaz;
            product.discountPrice = discountPrice !== undefined ? discountPrice : product.discountPrice;
            product.category = category || product.category;
            product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
            product.inStock = inStock !== undefined ? inStock : product.inStock;
            product.isFeatured =
                isFeatured !== undefined ? (isFeatured === 'true' || isFeatured === true) : product.isFeatured;
            product.showOnHome =
                showOnHome !== undefined ? (showOnHome === 'true' || showOnHome === true) : product.showOnHome;

            // Append new images if any
            if (req.files && req.files.length > 0) {
                const newImages = req.files.map((file) => `/uploads/${file.filename}`);
                product.images = [...product.images, ...newImages];
            }

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            await product.deleteOne();
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
