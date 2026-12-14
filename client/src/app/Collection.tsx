'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types';
import styles from './page.module.css';

const validPrice = (value: string) =>
  !value || (/^\d+(\.\d{1,2})?$/.test(value) && Number.isFinite(Number(value)));

export default function Collection({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const lower = Number(min);
  const upper = max ? Number(max) : Infinity;
  const error = !validPrice(min) || !validPrice(max)
    ? 'Enter non-negative prices with up to two decimal places.'
    : lower > upper ? 'Minimum price cannot exceed maximum price.' : '';
  const term = query.trim().toLowerCase();
  const matches = products.filter(({ name, price }) =>
    name.toLowerCase().includes(term) && price >= lower && price <= upper
  );

  function reset() {
    setQuery('');
    setMin('');
    setMax('');
  }

  return (
    <>
      <div className={styles.filters} role="search" aria-label="Plant collection">
        <label>Search plants
          <input type="search" placeholder="Try Calathea" value={query}
            onChange={event => setQuery(event.target.value)} />
        </label>
        <label>Min price (Rs.)
          <input inputMode="decimal" placeholder="0" value={min} aria-invalid={!!error}
            aria-describedby="price-error" onChange={event => setMin(event.target.value)} />
        </label>
        <label>Max price (Rs.)
          <input inputMode="decimal" placeholder="Any" value={max} aria-invalid={!!error}
            aria-describedby="price-error" onChange={event => setMax(event.target.value)} />
        </label>
        <button type="button" onClick={reset}>Reset filters</button>
      </div>
      <p id="price-error" role="alert" className={styles.priceError}>{error}</p>
      {!error && (
        <>
          <p role="status" className={styles.resultCount}>
            {matches.length ? `${matches.length} of ${products.length} plants` : 'No plants match your filters.'}
          </p>
          <div className={styles.productGrid}>
            {matches.map(product => (
              <div className={styles.productFrame} key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
