'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { apiClient } from '@/lib/api';
import { Order } from '@/types';
import OrderSummary from '@/components/OrderSummary';
import ButtonLink from '@/components/ui/ButtonLink';
import Spinner from '@/components/ui/Spinner';
import styles from './success.module.css';

function OrderSuccessContent() {
  const orderId = useSearchParams().get('id');
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setError('No order reference found.');
      setLoading(false);
      return;
    }
    apiClient
      .get<Order>(`/orders/${orderId}`)
      .then(({ data }) => setOrder(data))
      .catch(() => setError('We could not load this order.'))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) return <Spinner size="lg" label="Confirming your order..." fullPage />;

  if (error || !order) {
    return (
      <main className={styles.page}>
        <div className={styles.card}>
          <h1>Order not found</h1>
          <p className={styles.muted}>{error}</p>
          <ButtonLink href="/">Back to Shop</ButtonLink>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <div className={styles.check} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </div>
        <h1>Order Placed Successfully!</h1>
        <p className={styles.muted}>
          Thank you, {order.customer.name}. A confirmation has been sent to {order.customer.email}.
        </p>

        <dl className={styles.meta}>
          <div>
            <dt>Order ID</dt>
            <dd>{order.id}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd className={styles.status}>{order.status}</dd>
          </div>
          <div>
            <dt>Deliver to</dt>
            <dd>
              {order.customer.address}, {order.customer.city} - {order.customer.pincode}
            </dd>
          </div>
        </dl>

        <OrderSummary lines={order.items} total={order.totalAmount} title="Items Ordered" />

        <ButtonLink href="/" variant="solid" className={styles.action}>
          Continue Shopping
        </ButtonLink>
      </div>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<Spinner size="lg" fullPage />}>
      <OrderSuccessContent />
    </Suspense>
  );
}
