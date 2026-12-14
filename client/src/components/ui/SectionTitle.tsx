import styles from './SectionTitle.module.css';

export default function SectionTitle({ children }: { children: string }) {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>{children}</h2>
    </div>
  );
}
