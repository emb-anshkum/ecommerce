'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import { useCart } from '@/store/cart';
import { apiClient } from '@/lib/api';
import { Customer, Order } from '@/types';
import OrderSummary from '@/components/OrderSummary';
import FormField from '@/components/ui/FormField';
import Button from '@/components/ui/Button';
import ButtonLink from '@/components/ui/ButtonLink';
import Spinner from '@/components/ui/Spinner';
import styles from './checkout.module.css';

type Errors = Partial<Record<keyof Customer, string>>;

const fields: { name: keyof Customer; label: string; type?: string; inputMode?: 'numeric' | 'email' | 'tel'; maxLength?: number; wide?: boolean }[] = [
  { name: 'name', label: 'Full Name', wide: true },
  { name: 'email', label: 'Email', type: 'email', inputMode: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', inputMode: 'tel', maxLength: 10 },
  { name: 'address', label: 'Address', wide: true },
  { name: 'city', label: 'City' },
  { name: 'pincode', label: 'Pincode', inputMode: 'numeric', maxLength: 6 },
];

const emptyCustomer: Customer = { name: '', email: '', phone: '', address: '', city: '', pincode: '' };

const validate = (c: Customer): Errors => {
  const errors: Errors = {};
  if (!c.name.trim()) errors.name = 'Name is required';
  if (!/^\S+@\S+\.\S+$/.test(c.email)) errors.email = 'Enter a valid email';
  if (!/^\d{10}$/.test(c.phone)) errors.phone = 'Enter a 10 digit phone number';
  if (!c.address.trim()) errors.address = 'Address is required';
  if (!c.city.trim()) errors.city = 'City is required';
  if (!/^\d{6}$/.test(c.pincode)) errors.pincode = 'Enter a 6 digit pincode';
  return errors;
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, products, hydrated, clearCart, getTotalPrice } = useCart();
  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [placed, setPlaced] = useState(false);

  const lines = items
    .map((item) => {
      const p = products[item.productId];
      return p ? { productId: p.id, name: p.name, image: p.image, price: p.price, quantity: item.quantity } : null;
    })
    .filter((l): l is NonNullable<typeof l> => l !== null);

  const handleChange = (name: keyof Customer, value: string) => {
    setCustomer((c) => ({ ...c, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(customer);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      const { data } = await apiClient.post<Order>('/orders', {
        customer,
        items: items.map(({ productId, quantity }) => ({ productId, quantity })),
      });
      setPlaced(true);
      clearCart();
      router.replace(`/order-success?id=${encodeURIComponent(data.id)}`);
    } catch (err) {
      const message = (err as AxiosError<{ error?: string }>).response?.data?.error;
      setSubmitError(message || 'Could not place your order. Please try again.');
      setSubmitting(false);
    }
  };

  if (!hydrated || placed) {
    return <Spinner size="lg" label={placed ? 'Placing your order...' : 'Loading cart...'} fullPage />;
  }

  if (lines.length === 0) {
    return (
      <main className={styles.empty}>
        <h1>Your cart is empty</h1>
        <p>Add some plants before checking out.</p>
        <ButtonLink href="/#top-selling">Browse Plants</ButtonLink>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Checkout</h1>
      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <h2>Shipping Details</h2>
          <div className={styles.fields}>
            {fields.map((f) => (
              <FormField
                key={f.name}
                name={f.name}
                label={f.label}
                type={f.type || 'text'}
                inputMode={f.inputMode}
                maxLength={f.maxLength}
                value={customer[f.name]}
                error={errors[f.name]}
                onChange={(e) => handleChange(f.name, e.target.value)}
                className={f.wide ? styles.wide : ''}
              />
            ))}
          </div>
          <div className={styles.payment}>
            <span>Payment</span>
            <strong>Cash on Delivery</strong>
          </div>
          {submitError && <p className={styles.submitError} role="alert">{submitError}</p>}
          <Button variant="solid" type="submit" loading={submitting} className={styles.submit}>
            Place Order
          </Button>
        </form>

        <OrderSummary lines={lines} total={getTotalPrice()} />
      </div>
    </main>
  );
}
