'use client';

import { useEffect, useRef, useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/store/cart';

const ADD_DELAY_MS = 400;
const ADDED_FEEDBACK_MS = 1200;

export function useAddToCart(product: Product) {
  const addItem = useCart((state) => state.addItem);
  const openCart = useCart((state) => state.openCart);
  const inCart = useCart((state) => state.items.find((i) => i.productId === product.id)?.quantity ?? 0);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const outOfStock = product.stock === 0 || inCart >= product.stock;

  const addToCart = () => {
    if (outOfStock || adding) return;
    setAdding(true);
    timers.current.push(
      setTimeout(() => {
        addItem(product, 1);
        setAdding(false);
        setAdded(true);
        timers.current.push(setTimeout(() => setAdded(false), ADDED_FEEDBACK_MS));
      }, ADD_DELAY_MS)
    );
  };

  return { addToCart, openCart, adding, added, outOfStock, inCart };
}
