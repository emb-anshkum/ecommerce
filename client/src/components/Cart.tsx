'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/store/cart';
import { formatPrice } from '@/lib/format';
import { content } from '@/lib/content';
import Button from './ui/Button';
import styles from './Cart.module.css';

const t = content.cart;

export default function Cart() {
  const router = useRouter();
  const { items, products, isOpen, closeCart, removeItem, updateQuantity, clearCart, getTotalPrice } =
    useCart();
  const drawerRef = useRef<HTMLElement>(null);

  const goToCheckout = () => {
    closeCart();
    router.push('/checkout');
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const drawer = drawerRef.current;
    document.body.style.overflow = 'hidden';
    drawer?.querySelector<HTMLElement>('button, a, input')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
        return;
      }
      if (event.key !== 'Tab' || !drawer) return;

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled)')
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeCart();
      }}
    >
      <aside
        ref={drawerRef}
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
      >
        <header className={styles.header}>
          <h2 id="cart-title">{t.title}</h2>
          <button className={styles.close} onClick={closeCart} aria-label={t.close}>
            &times;
          </button>
        </header>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p>{t.empty}</p>
            <Button
              variant="outline"
              onClick={() => {
                closeCart();
                router.push('/#top-selling');
              }}
            >
              Browse plants
            </Button>
          </div>
        ) : (
          <>
            <ul className={styles.items}>
              {items.map((item) => {
                const product = products[item.productId];
                if (!product) return null;
                return (
                  <li key={item.productId} className={styles.item}>
                    <img src={product.image} alt={product.name} className={styles.thumb} />
                    <div className={styles.info}>
                      <h4>{product.name}</h4>
                      <span>{formatPrice(product.price * item.quantity)}</span>
                      <div className={styles.qty}>
                        <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} aria-label={t.decrease}>-</button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          disabled={item.quantity >= product.stock}
                          aria-label={t.increase}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button className={styles.remove} onClick={() => removeItem(item.productId)} aria-label={t.remove}>
                      &times;
                    </button>
                  </li>
                );
              })}
            </ul>
            <footer className={styles.summary}>
              <div className={styles.total}>
                <span>{t.total}</span>
                <strong>{formatPrice(getTotalPrice())}</strong>
              </div>
              <Button variant="solid" className={styles.full} onClick={goToCheckout}>
                {t.checkout}
              </Button>
              <Button variant="outline" className={styles.full} onClick={clearCart}>{t.clear}</Button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
