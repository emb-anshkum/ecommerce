'use client';

import { Product } from '@/types';
import { formatPrice } from '@/lib/format';
import { content } from '@/lib/content';
import ButtonLink from './ui/ButtonLink';
import AddToCartButton from './ui/AddToCartButton';
import styles from './FeatureCard.module.css';

interface FeatureCardProps {
  product: Product;
  title: string;
  reverse?: boolean;
}

export default function FeatureCard({ product, title, reverse = false }: FeatureCardProps) {
  return (
    <article className={`${styles.card} ${reverse ? styles.reverse : ''}`}>
      <img src={product.image} alt={product.name} className={styles.image} />
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{product.description}</p>
        <span className={styles.price}>{formatPrice(product.price)}</span>
        <div className={styles.actions}>
          <ButtonLink href={content.home.hero.cta.href}>{content.product.explore}</ButtonLink>
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
