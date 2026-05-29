export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
}

export interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'pending' | 'shipped' | 'delivered';
  items: Array<{ id: string; name: string; quantity: number; price: number }>;
}