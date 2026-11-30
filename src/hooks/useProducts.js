import { useEffect, useState } from 'react';
import { PRODUCTS } from '../../shared/products.js';
import { api } from '../services/api.js';

/** The server's catalogue; the built-in one only if the server cannot be reached. */
export function useProducts() {
  const [state, setState] = useState({ products: [], loading: true });
  useEffect(() => {
    api
      .getProducts()
      .then(({ products }) => setState({ products, loading: false }))
      .catch(() => setState({ products: PRODUCTS, loading: false }));
  }, []);
  return state;
}
