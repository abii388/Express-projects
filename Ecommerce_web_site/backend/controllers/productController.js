const Product = require('../models/Product');
const fs = require('fs');
const path = require('path');

// @desc    Get all products (with search, filters, pagination, and sorting)
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const pageSize = Number(req.query.limit) || 8;
    const page = Number(req.query.page) || 1;

    // Search query mapping (name or description contains keyword)
    const keyword = req.query.keyword
      ? {
          $or: [
            { name: { $regex: req.query.keyword, $options: 'i' } },
            { description: { $regex: req.query.keyword, $options: 'i' } },
          ],
        }
      : {};

    // Category filter mapping
    const categoryFilter = req.query.category && req.query.category !== 'All'
      ? { category: req.query.category }
      : {};

    // Price range filter mapping
    let priceFilter = {};
    if (req.query.minPrice || req.query.maxPrice) {
      priceFilter.price = {};
      if (req.query.minPrice) priceFilter.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) priceFilter.price.$lte = Number(req.query.maxPrice);
    }

    // Combine all filters
    const queryFilter = { ...keyword, ...categoryFilter, ...priceFilter };

    // Count matching products
    const count = await Product.countDocuments(queryFilter);

    // Sorting
    let sortQuery = { createdAt: -1 }; // Default to newest
    if (req.query.sortBy) {
      if (req.query.sortBy === 'priceAsc') {
        sortQuery = { price: 1 };
      } else if (req.query.sortBy === 'priceDesc') {
        sortQuery = { price: -1 };
      } else if (req.query.sortBy === 'newest') {
        sortQuery = { createdAt: -1 };
      }
    }

    // Execute query with pagination
    const products = await Product.find(queryFilter)
      .sort(sortQuery)
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    // Get all unique categories for filters
    const categories = await Product.distinct('category');

    res.json({
      products,
      page,
      pages: Math.ceil(count / pageSize),
      totalProducts: count,
      categories,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a product (Admin only)
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;

    // Check if images are uploaded
    let imagePaths = [];
    if (req.files && req.files.length > 0) {
      imagePaths = req.files.map((file) => `uploads/${file.filename}`);
    } else {
      // Default placeholder if no image provided
      imagePaths = ['uploads/placeholder.png'];
    }

    const product = new Product({
      name,
      description,
      price: Number(price),
      stock: Number(stock),
      category,
      images: imagePaths,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a product (Admin only)
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category, existingImages } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.description = description || product.description;
      product.price = price !== undefined ? Number(price) : product.price;
      product.stock = stock !== undefined ? Number(stock) : product.stock;
      product.category = category || product.category;

      // Handle images update
      let updatedImages = [];

      // Parse existing images that are retained
      if (existingImages) {
        // existingImages could be a string or an array
        updatedImages = Array.isArray(existingImages) 
          ? existingImages 
          : [existingImages];
      }

      // Check if new images are uploaded
      if (req.files && req.files.length > 0) {
        const newImages = req.files.map((file) => `uploads/${file.filename}`);
        updatedImages = [...updatedImages, ...newImages];
      }

      // If no images at all, keep old or placeholder
      if (updatedImages.length === 0) {
        updatedImages = product.images.length > 0 ? product.images : ['uploads/placeholder.png'];
      }

      // Proactively clean up files that were deleted from product images array
      const deletedImages = product.images.filter(img => !updatedImages.includes(img) && img !== 'uploads/placeholder.png');
      deletedImages.forEach(img => {
        const fullPath = path.join(__dirname, '../', img);
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      });

      product.images = updatedImages;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product (Admin only)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      // Delete associated image files
      product.images.forEach((img) => {
        if (img !== 'uploads/placeholder.png') {
          const fullPath = path.join(__dirname, '../', img);
          if (fs.existsSync(fullPath)) {
            fs.unlinkSync(fullPath);
          }
        }
      });

      await Product.findByIdAndDelete(req.params.id);
      res.json({ message: 'Product deleted successfully' });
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
