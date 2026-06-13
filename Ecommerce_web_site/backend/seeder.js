const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const seedData = async () => {
  try {
    // Clear existing logs
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('Database cleared...');

    // 1. Create Default Users
    const salt = await bcrypt.genSalt(10);
    const hashedAdminPassword = await bcrypt.hash('admin123', salt);
    const hashedCustomerPassword = await bcrypt.hash('customer123', salt);

    const users = await User.insertMany([
      {
        name: 'Nexus Admin',
        email: 'admin@nexus.com',
        password: hashedAdminPassword,
        role: 'admin',
      },
      {
        name: 'Jane Customer',
        email: 'customer@nexus.com',
        password: hashedCustomerPassword,
        role: 'customer',
      },
    ]);

    console.log('Users seeded successfully!');

    // 2. Create Premium Catalog Products
    const products = await Product.insertMany([
      {
        name: 'Quantum Sound Wireless Headphones',
        description: 'Premium active noise-cancelling over-ear headphones with custom spatial audio mapping, 40-hour battery life, fast charging, and brushed metal contours.',
        price: 249.99,
        images: ['uploads/placeholder.png'],
        stock: 12,
        category: 'Electronics',
      },
      {
        name: 'Vortex Mechanical Gaming Keyboard',
        description: 'Full-sized high-precision hot-swappable keyboard with linear yellow switches, frosted glass translucent base, dynamic south-facing custom RGB, and premium PBT double-shot keycaps.',
        price: 139.50,
        images: ['uploads/placeholder.png'],
        stock: 25,
        category: 'Electronics',
      },
      {
        name: 'Classic Amberwood Quartz Watch',
        description: 'Sleek premium quartz watch featuring a dark ebony wooden bezel, full sapphire crystal glass lens, midnight-black leather straps, and glowing brass dials.',
        price: 189.00,
        images: ['uploads/placeholder.png'],
        stock: 8,
        category: 'Accessories',
      },
      {
        name: 'Urban Obsidian Backpack',
        description: 'Heavy-duty water-resistant commuter backpack with modular compartments, padded 16-inch laptop pocket, anti-theft zipper covers, and padded ergonomic mesh straps.',
        price: 89.99,
        images: ['uploads/placeholder.png'],
        stock: 18,
        category: 'Accessories',
      },
      {
        name: 'Minimalist Cerulean Bomber Jacket',
        description: 'Slim-fit weather-insulated nylon windbreaker jacket with fleece linings, dual secure zip pockets, tactical ribbed neck seams, and modular sleeve patches.',
        price: 115.00,
        images: ['uploads/placeholder.png'],
        stock: 15,
        category: 'Apparel',
      },
      {
        name: 'Suede Camel Slip-ons',
        description: 'Handcrafted authentic camel suede slip-on shoes with soft memory foam cushions, durable natural rubber grip outsoles, and hand-stitched details.',
        price: 95.00,
        images: ['uploads/placeholder.png'],
        stock: 5, // low stock!
        category: 'Apparel',
      },
      {
        name: 'Glassmorphic LED Desk Ambient Tube',
        description: 'Tall vertical ambient tube light with smart sound-sync control, custom spectrum mapping via button prompts, premium aluminium shell, and heavy frosted glass stand.',
        price: 59.99,
        images: ['uploads/placeholder.png'],
        stock: 30,
        category: 'Home Decor',
      },
      {
        name: 'Nordic Ceramic Coffee Set',
        description: 'Minimalist hand-thrown matte ceramic set containing an insulated matching carafe, a stainless steel drip cone, and 4 matching double-walled coffee cups.',
        price: 49.50,
        images: ['uploads/placeholder.png'],
        stock: 0, // sold out!
        category: 'Home Decor',
      },
    ]);

    console.log('Catalog products seeded successfully!');
    console.log('Seeder process completed! Exiting...');
    process.exit(0);
  } catch (error) {
    console.error(`Error during seeder execution: ${error.message}`);
    process.exit(1);
  }
};

seedData();
