import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import ProductList from '../ProductList';
import { useCartStore } from '../../stores/useCartStore';

const renderProductList = () => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <ProductList />
      </MemoryRouter>
    </QueryClientProvider>
  );
};

describe('ProductList', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it('shows loading state initially', () => {
    renderProductList();
    expect(screen.getByText(/loading products/i)).toBeInTheDocument();
  });

  it('renders products after loading', async () => {
    renderProductList();
    await waitFor(() => {
      expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
    });
    expect(screen.getByText('Smart Watch')).toBeInTheDocument();
    expect(screen.getByText('Bluetooth Speaker')).toBeInTheDocument();
  });

  it('shows the products heading', async () => {
    renderProductList();
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /products/i })).toBeInTheDocument();
    });
  });
});
