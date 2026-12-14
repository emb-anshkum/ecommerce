import express from 'express';
import mongoose from 'mongoose';
import { Order } from '../models/Order';
import { Product } from '../models/Product';
import { mockProducts } from './products';

const router = express.Router();

interface OrderItemInput {
  productId: string;
  quantity: number;
}

interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

interface MemoryOrder {
  id: string;
  customer: Customer;
  items: { productId: string; name: string; image: string; price: number; quantity: number }[];
  totalAmount: number;
  status: string;
  createdAt: string;
}

const memoryOrders: MemoryOrder[] = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

const validateCustomer = (c: Partial<Customer> | undefined): string | null => {
  if (!c) return 'Customer details are required';
  if (!c.name?.trim()) return 'Name is required';
  if (!c.email || !/^\S+@\S+\.\S+$/.test(c.email)) return 'A valid email is required';
  if (!c.phone || !/^\d{10}$/.test(c.phone)) return 'Phone must be 10 digits';
  if (!c.address?.trim()) return 'Address is required';
  if (!c.city?.trim()) return 'City is required';
  if (!c.pincode || !/^\d{6}$/.test(c.pincode)) return 'Pincode must be 6 digits';
  return null;
};

const validateItems = (items: unknown): items is OrderItemInput[] =>
  Array.isArray(items) &&
  items.length > 0 &&
  items.every((i) => i && typeof i.productId === 'string' && Number.isInteger(i.quantity) && i.quantity > 0);

router.get('/', async (req, res) => {
  if (!isDbConnected()) return res.json(memoryOrders);
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

router.get('/:id', async (req, res) => {
  if (!isDbConnected()) {
    const order = memoryOrders.find((o) => o.id === req.params.id);
    return order ? res.json(order) : res.status(404).json({ error: 'Order not found' });
  }
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

router.post('/', async (req, res) => {
  const { customer, items } = req.body;

  const customerError = validateCustomer(customer);
  if (customerError) return res.status(400).json({ error: customerError });
  if (!validateItems(items)) return res.status(400).json({ error: 'Invalid order items' });

  if (!isDbConnected()) {
    const lines = [];
    for (const item of items) {
      const product = mockProducts.find((p) => p.id === item.productId);
      if (!product) return res.status(404).json({ error: `Product ${item.productId} not found` });
      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Only ${product.stock} left for ${product.name}` });
      }
      lines.push({ product, quantity: item.quantity });
    }

    lines.forEach(({ product, quantity }) => {
      product.stock -= quantity;
    });

    const order: MemoryOrder = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      customer,
      items: lines.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
      })),
      totalAmount: lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    memoryOrders.push(order);
    return res.status(201).json(order);
  }

  try {
    let totalAmount = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ error: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for ${product.name}` });
      }

      totalAmount += product.price * item.quantity;
      product.stock -= item.quantity;
      await product.save();
    }

    const order = new Order({
      userId: customer.email,
      items,
      totalAmount,
      status: 'pending',
    });

    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;

    if (!status || !['pending', 'processing', 'shipped', 'delivered', 'cancelled'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete order' });
  }
});

export default router;
