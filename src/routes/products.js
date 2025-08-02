const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const permit = require('../middleware/roles');
const upload = require('../utils/upload');

const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.post('/', auth, permit('admin'), upload.single('image'), async (req, res) => {
  const { name, description, price, quantity } = req.body;
  const image = req.file ? req.file.filename : null;
  const product = new Product({ name, description, price, quantity, image });
  await product.save();
  res.json(product);
});

router.put('/:id', auth, permit('admin'), upload.single('image'), async (req, res) => {
  const updates = { ...req.body };
  if (req.file) updates.image = req.file.filename;
  const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
});

router.delete('/:id', auth, permit('admin'), async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

module.exports = router;