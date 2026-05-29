import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { fetchProducts } from '../api/products';

export const handlers = [
  http.get('/products', async () => {
    const products = await fetchProducts();
    return HttpResponse.json(products);
  }),
];

export const server = setupServer(...handlers);
