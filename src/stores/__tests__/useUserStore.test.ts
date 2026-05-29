import { describe, it, expect, beforeEach } from 'vitest';
import { useUserStore } from '../useUserStore';
import type { Address } from '../../types';

const testUser = { name: 'Alice', email: 'alice@example.com' };

const testAddress: Address = {
  id: '1',
  street: '123 Main St',
  city: 'Anytown',
  state: 'CA',
  zip: '90210',
};

describe('useUserStore', () => {
  beforeEach(() => {
    useUserStore.getState().logout();
  });

  it('starts with no user', () => {
    expect(useUserStore.getState().user).toBeNull();
  });

  it('logs in a user', () => {
    useUserStore.getState().login(testUser);
    expect(useUserStore.getState().user).toEqual(testUser);
  });

  it('logs out a user', () => {
    useUserStore.getState().login(testUser);
    useUserStore.getState().logout();
    expect(useUserStore.getState().user).toBeNull();
  });

  it('updates profile', () => {
    useUserStore.getState().login(testUser);
    useUserStore.getState().updateProfile({ name: 'Bob', email: 'bob@example.com' });
    expect(useUserStore.getState().user?.name).toBe('Bob');
  });

  it('starts with empty addresses', () => {
    expect(useUserStore.getState().addresses).toHaveLength(0);
  });

  it('adds an address', () => {
    useUserStore.getState().addAddress(testAddress);
    expect(useUserStore.getState().addresses).toHaveLength(1);
    expect(useUserStore.getState().addresses[0].street).toBe('123 Main St');
  });

  it('clears addresses on logout', () => {
    useUserStore.getState().addAddress(testAddress);
    useUserStore.getState().logout();
    expect(useUserStore.getState().addresses).toHaveLength(0);
  });

  it('starts with empty orders', () => {
    expect(useUserStore.getState().orders).toHaveLength(0);
  });
});
