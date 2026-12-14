import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import ProductCard from './ProductCard';
import { useCart } from '@/store/cart';

const mockProduct = {
  id: '1',
  name: 'Test Product',
  description: 'Test Description',
  price: 999,
  image: '/images/plant-1.png',
  stock: 5,
};

describe('ProductCard Component', () => {
  beforeEach(() => {
    useCart.getState().clearCart();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders product information and image', () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('Rs. 999/-')).toBeInTheDocument();
    expect(screen.getByAltText('Test Product')).toHaveAttribute('src', '/images/plant-1.png');
  });

  it('adds the product to the cart', () => {
    render(<ProductCard product={mockProduct} />);

    fireEvent.click(screen.getByRole('button', { name: /Add Test Product to cart/i }));
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(useCart.getState().getTotalItems()).toBe(1);
  });

  it('opens the cart when the product is already in the bag', () => {
    render(<ProductCard product={mockProduct} />);

    fireEvent.click(screen.getByRole('button', { name: /Add Test Product to cart/i }));
    act(() => {
      vi.advanceTimersByTime(500);
    });
    act(() => {
      vi.advanceTimersByTime(1200);
    });

    const viewCartButton = screen.getByRole('button', { name: 'View Test Product in cart' });
    expect(viewCartButton).toHaveTextContent('✓');
    fireEvent.click(viewCartButton);

    expect(useCart.getState().isOpen).toBe(true);
    expect(useCart.getState().getTotalItems()).toBe(1);
  });

  it('disables the button when out of stock', () => {
    render(<ProductCard product={{ ...mockProduct, stock: 0 }} />);

    expect(screen.getByRole('button', { name: /Out of stock/i })).toBeDisabled();
  });
});
