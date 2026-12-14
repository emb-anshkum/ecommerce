import { formatPrice } from '@/lib/format';
import styles from './OrderSummary.module.css';

export interface SummaryLine {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface OrderSummaryProps {
  lines: SummaryLine[];
  total: number;
  title?: string;
}

export default function OrderSummary({ lines, total, title = 'Order Summary' }: OrderSummaryProps) {
  return (
    <section className={styles.summary}>
      <h3>{title}</h3>
      <ul className={styles.lines}>
        {lines.map((line) => (
          <li key={line.productId} className={styles.line}>
            <img src={line.image} alt={line.name} />
            <div className={styles.info}>
              <span className={styles.name}>{line.name}</span>
              <span className={styles.qty}>Qty: {line.quantity}</span>
            </div>
            <span className={styles.price}>{formatPrice(line.price * line.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className={styles.row}>
        <span>Shipping</span>
        <span>Free</span>
      </div>
      <div className={`${styles.row} ${styles.total}`}>
        <span>Total</span>
        <strong>{formatPrice(total)}</strong>
      </div>
    </section>
  );
}
