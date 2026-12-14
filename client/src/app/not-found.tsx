import ButtonLink from '@/components/ui/ButtonLink';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <section className={styles.content} aria-labelledby="not-found-title">
        <p className={styles.eyebrow}>PAGE NOT FOUND</p>
        <div className={styles.layout}>
          <p className={styles.code} aria-hidden="true">404</p>
          <div className={styles.message}>
            <h1 id="not-found-title">This page isn’t here.</h1>
            <p>The address may be outdated or misspelled.</p>
            <div className={styles.actions}>
              <ButtonLink href="/" variant="solid">Back to home</ButtonLink>
              <ButtonLink href="/#top-selling">Browse plants</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
