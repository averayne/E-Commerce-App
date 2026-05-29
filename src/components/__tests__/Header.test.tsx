import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import Header from '../Header';
import { useCartStore } from '../../stores/useCartStore';

const renderHeader = () =>
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  );

describe('Header', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it('renders the site logo link', () => {
    renderHeader();
    expect(screen.getByText('E-Commerce App')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: /products/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /my orders/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /profile/i })).toBeInTheDocument();
  });

  it('renders cart link without count when cart is empty', () => {
    renderHeader();
    const cartLink = screen.getByRole('link', { name: /^cart$/i });
    expect(cartLink).toBeInTheDocument();
  });

  it('shows cart item count when items are in cart', () => {
    useCartStore.getState().addItem({ id: '1', name: 'Test', price: 10, image: '' });
    renderHeader();
    expect(screen.getByText(/cart \(1\)/i)).toBeInTheDocument();
  });
});
