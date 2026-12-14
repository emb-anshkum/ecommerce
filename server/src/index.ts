import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import productsRouter from './routes/products';
import ordersRouter from './routes/orders';

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || '5000', 10);

app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3000' }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);

const startServer = async () => {
  try {
    await connectDatabase();
  } catch (error) {
    console.log('⚠ Continuing without database connection');
  }

  const server = app.listen(PORT, () => {
    console.log(`✓ Server running on port ${PORT}`);
    console.log(`✓ API: http://localhost:${PORT}/api`);
    console.log(`✓ Health: http://localhost:${PORT}/health`);
  });

  server.on('error', (err: NodeJS.ErrnoException) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`✗ Port ${PORT} is already in use`);
      console.log('⚠ Trying alternate port...');
      process.exit(1);
    } else {
      console.error('✗ Server error:', err);
      process.exit(1);
    }
  });
};

startServer();
