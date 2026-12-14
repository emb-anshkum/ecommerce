'use client';

import { useEffect } from 'react';
import { useCart } from '@/store/cart';

export default function CartHydrator() {
  useEffect(() => {
    Promise.resolve(useCart.persist.rehydrate()).then(() => useCart.getState().setHydrated());
  }, []);

  return null;
}
