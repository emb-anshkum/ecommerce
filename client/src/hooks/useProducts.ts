'use client';

import { useCallback, useEffect, useState } from 'react';
import { Product } from '@/types';
import { apiClient } from '@/lib/api';
import { content } from '@/lib/content';
import { useCart } from '@/store/cart';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get<Product[]>('/products');
      setProducts(response.data);
      useCart.getState().syncProducts(response.data);
    } catch {
      setError(content.errors.loadProducts);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, retry: fetchProducts };
}
