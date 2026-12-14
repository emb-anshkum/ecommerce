'use client';

import { Product } from '@/types';
import { useAddToCart } from '@/hooks/useAddToCart';
import { content, fill } from '@/lib/content';
import Button from './Button';
import BagIcon from './BagIcon';

const t = content.product;

interface AddToCartButtonProps {
  product: Product;
  showLabel?: boolean;
}

export default function AddToCartButton({ product, showLabel = false }: AddToCartButtonProps) {
  const { addToCart, openCart, adding, added, outOfStock, inCart } = useAddToCart(product);
  const label = outOfStock
    ? t.outOfStock
    : fill(t.addToCart, { name: product.name });

  return (
    <Button
      variant={showLabel ? 'solid' : 'icon'}
      onClick={inCart > 0 ? openCart : addToCart}
      loading={adding}
      disabled={outOfStock && inCart === 0}
      aria-label={added ? 'Added to bag' : inCart > 0 ? `View ${product.name} in cart` : label}
      title={added ? t.added : inCart > 0 ? 'View in cart' : label}
    >
      {showLabel ? (
        <span aria-live="polite">
          {added ? 'Added to Bag' : inCart > 0 ? `In Bag (${inCart})` : outOfStock ? t.outOfStock : 'Add to Bag'}
        </span>
      ) : (
        inCart > 0 ? <span aria-hidden="true">&#10003;</span> : <BagIcon />
      )}
    </Button>
  );
}
