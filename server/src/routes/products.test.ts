import { describe, expect, it } from 'vitest';
import request from 'supertest';
import express from 'express';
import productsRouter from '../routes/products';

const app = express();
app.use(express.json());
app.use('/api/products', productsRouter);

describe('Products API', () => {
  describe('GET /api/products', () => {
    it('should return an array of products', async () => {
      const response = await request(app).get('/api/products');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('POST /api/products', () => {
    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/products')
        .send({ name: 'Test Product' });
      expect(response.status).toBe(400);
    });

    it('should return 400 for invalid price', async () => {
      const response = await request(app)
        .post('/api/products')
        .send({
          name: 'Test',
          description: 'Test',
          price: 'invalid',
          image: 'test.jpg',
        });
      expect(response.status).toBe(400);
    });
  });
});
