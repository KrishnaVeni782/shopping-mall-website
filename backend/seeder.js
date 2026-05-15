const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(() => console.log('MongoDB Connected'));

const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');

const seedData = async () => {
  // Clear existing data
  await User.deleteMany();
  await Category.deleteMany();
  await Product.deleteMany();

  // Create admin user
  const admin = await User.create({
    name: 'CNR Admin',
    email: 'admin@cnrmall.com',
    password: 'admin123',
    role: 'admin',
    phone: '9876543210'
  });
  console.log('✅ Admin created: admin@cnrmall.com / admin123');

  // Create categories
  const cats = await Category.insertMany([
    { name: 'Electronics' },
    { name: 'Fashion' },
    { name: 'Groceries' },
    { name: 'Home & Kitchen' },
    { name: 'Sports' },
    { name: 'Toys' }
  ]);
  console.log('✅ Categories created');

  // Create products
  await Product.insertMany([
    { name: 'Samsung Galaxy A54', description: 'Latest Samsung smartphone with 50MP camera', price: 28999, discountPrice: 34999, category: cats[0]._id, brand: 'Samsung', stock: 20, isFeatured: true },
    { name: 'boAt Airdopes 141', description: 'Wireless earbuds with 42 hours battery', price: 1299, discountPrice: 1999, category: cats[0]._id, brand: 'boAt', stock: 50, isFeatured: true },
    { name: 'Men\'s Casual Shirt', description: 'Premium cotton casual shirt for men', price: 599, discountPrice: 1200, category: cats[1]._id, brand: 'CNR Fashion', stock: 100, isFeatured: true },
    { name: 'Women\'s Kurta Set', description: 'Beautiful printed cotton kurta set', price: 799, discountPrice: 1500, category: cats[1]._id, brand: 'CNR Fashion', stock: 80, isFeatured: true },
    { name: 'Basmati Rice 5kg', description: 'Premium quality long grain basmati rice', price: 450, category: cats[2]._id, brand: 'India Gate', stock: 200 },
    { name: 'Toor Dal 1kg', description: 'Fresh and clean toor dal', price: 120, category: cats[2]._id, brand: 'CNR Groceries', stock: 300 },
    { name: 'Prestige Pressure Cooker', description: '5 litre stainless steel pressure cooker', price: 1899, discountPrice: 2500, category: cats[3]._id, brand: 'Prestige', stock: 30, isFeatured: true },
    { name: 'Cricket Bat - Kashmir Willow', description: 'Full size cricket bat for practice', price: 699, discountPrice: 1000, category: cats[4]._id, brand: 'SG', stock: 40 }
  ]);
  console.log('✅ Products created');
  console.log('\n🚀 Seed complete! Login with admin@cnrmall.com / admin123');
  process.exit();
};

seedData().catch(err => { console.error(err); process.exit(1); });
