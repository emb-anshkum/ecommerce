import express from 'express';
import mongoose from 'mongoose';
import { Product } from '../models/Product';

const router = express.Router();

const isDbConnected = () => mongoose.connection.readyState === 1;

export const mockProducts = [
  {
    id: '1',
    name: 'Calathea Plant',
    description: 'Vibrant patterned leaves, ideal for low light corners',
    price: 359,
    image: '/images/calathea.png',
    stock: 15,
  },
  {
    id: '2',
    name: 'Peace Lily',
    description: 'Air purifying indoor plant with glossy green foliage',
    price: 449,
    image: '/images/plant-5.png',
    stock: 20,
  },
  {
    id: '3',
    name: 'Mini Cactus',
    description: 'Low maintenance desert plant in a terracotta pot',
    price: 299,
    image: '/images/plant-1.png',
    stock: 30,
  },
  {
    id: '4',
    name: 'Monstera Deliciosa',
    description: 'Iconic split leaf plant for a bold tropical look',
    price: 799,
    image: '/images/plant-2.png',
    stock: 10,
  },
  {
    id: '5',
    name: 'Snake Plant',
    description: 'Hardy O2 plant that thrives with minimal care',
    price: 399,
    image: '/images/plant-3.png',
    stock: 25,
  },
  {
    id: '6',
    name: 'Aloe Vera',
    description: 'Soothing succulent with medicinal properties',
    price: 349,
    image: '/images/plant-6.png',
    stock: 18,
  },
];

router.get('/', async (req, res) => {
  if (!isDbConnected()) {
    return res.json(mockProducts);
  }
  try {
    const products = await Product.find();
    res.json(products.length ? products : mockProducts);
  } catch (error) {
    res.json(mockProducts);
  }
});

router.get('/:id', async (req, res) => {
  if (!isDbConnected()) {
    const product = mockProducts.find((p) => p.id === req.params.id);
    return product ? res.json(product) : res.status(404).json({ error: 'Product not found' });
  }
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, description, price, image, stock } = req.body;

    if (!name || !description || price === undefined || !image) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({ error: 'Invalid price' });
    }

    const product = new Product({
      name,
      description,
      price,
      image,
      stock: stock || 0,
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { name, description, price, image, stock } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name, description, price, image, stock },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

export default router;
