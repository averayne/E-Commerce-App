import { create } from 'zustand';
import type { Address, Order } from '../types';

export interface User {
	name: string;
	email: string;
}

interface UserStore {
	user: User | null;
	addresses: Address[];
	orders: Order[];
	login: (user: User) => void;
	logout: () => void;
	updateProfile: (user: User) => void;
	addAddress: (address: Address) => void;
	placeOrder: (order: Order) => void;
	removeOrder: (orderId: string) => void;
}

export const useUserStore = create<UserStore>((set) => ({
	user: null,
	addresses: [],
	orders: [],
	login: (user) => set({ user }),
	logout: () => set({ user: null, addresses: [], orders: [] }),
	updateProfile: (user) => set({ user }),
	addAddress: (address) => set((state) => ({ addresses: [...state.addresses, address] })),
	placeOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
	removeOrder: (orderId) => set((state) => ({ orders: state.orders.filter((o) => o.id !== orderId) })),
}));

export default useUserStore;
