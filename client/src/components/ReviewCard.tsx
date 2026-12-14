import styles from './ReviewCard.module.css';

export interface Review {
  name: string;
  rating: number;
  text: string;
}

export default function ReviewCard({ name, rating, text }: Review) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.avatar} aria-hidden="true">{name.charAt(0)}</div>
        <div>
          <h4>{name}</h4>
          <div className={styles.stars} aria-label={`${rating} out of 5 stars`} role="img">
            {'\u2605'.repeat(Math.max(0, Math.min(5, rating)))}
            <span className={styles.dim}>{'\u2605'.repeat(5 - Math.max(0, Math.min(5, rating)))}</span>
          </div>
        </div>
      </div>
      <p>{text}</p>
    </article>
  );
}
