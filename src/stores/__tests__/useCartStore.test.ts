import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from '../useCartStore';
import type { Product } from '../../types';

const product1: Product = { id: '1', name: 'Headphones', price: 149.99, image: '' };
const product2: Product = { id: '2', name: 'Watch', price: 199.99, image: '' };

describe('useCartStore', () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it('starts with an empty cart', () => {
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('adds an item to the cart', () => {
    useCartStore.getState().addItem(product1);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].id).toBe('1');
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it('increments quantity when adding the same item twice', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product1);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it('removes an item from the cart', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().removeItem('1');
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('clears all items', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product2);
    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('calculates totalItems correctly', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product2);
    expect(useCartStore.getState().totalItems()).toBe(3);
  });

  it('calculates totalPrice correctly', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product2);
    const expected = product1.price + product2.price;
    expect(useCartStore.getState().totalPrice()).toBeCloseTo(expected);
  });
});
