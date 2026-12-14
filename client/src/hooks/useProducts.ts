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

  const fetchProducts = useCallback(() => {
    return apiClient.get<Product[]>('/products')
      .then(({ data }) => {
        setProducts(data);
        useCart.getState().syncProducts(data);
      })
      .catch(() => setError(content.errors.loadProducts))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  function retry() {
    setLoading(true);
    setError(null);
    return fetchProducts();
  }

  return { products, loading, error, retry };
}
