import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import Cart from '../Cart';
import { useCartStore } from '../../stores/useCartStore';

const renderCart = () =>
  render(
    <MemoryRouter>
      <Cart />
    </MemoryRouter>
  );

describe('Cart', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it('shows empty cart message when cart is empty', () => {
    renderCart();
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('renders cart items', () => {
    useCartStore.getState().addItem({ id: '1', name: 'Headphones', price: 149.99, image: '' });
    renderCart();
    expect(screen.getByText('Headphones')).toBeInTheDocument();
  });

  it('shows total price', () => {
    useCartStore.getState().addItem({ id: '1', name: 'Headphones', price: 149.99, image: '' });
    renderCart();
    expect(screen.getByText(/total: \$149\.99/i)).toBeInTheDocument();
  });

  it('removes an item from the cart', () => {
    useCartStore.getState().addItem({ id: '1', name: 'Headphones', price: 149.99, image: '' });
    renderCart();
    const removeBtn = screen.getByRole('button', { name: /remove/i });
    fireEvent.click(removeBtn);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('clears the cart when Clear Cart is clicked', () => {
    useCartStore.getState().addItem({ id: '1', name: 'Headphones', price: 149.99, image: '' });
    useCartStore.getState().addItem({ id: '2', name: 'Watch', price: 199.99, image: '' });
    renderCart();
    const clearBtn = screen.getByRole('button', { name: /clear cart/i });
    fireEvent.click(clearBtn);
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
