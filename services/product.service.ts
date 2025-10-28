import { api } from '@/lib/api';
import { Product, ProductDto } from '@/types/product';

export const ProductService = {
  getAll: async (): Promise<Product[]> => {
    return api.get('/products');
  },

  getById: async (id: number): Promise<Product> => {
    return api.get(`/products/${id}`);
  },

  create: async (data: ProductDto) => {
    return api.post('/products', data);
  },

  update: async (id: number, data: ProductDto) => {
    return api.put(`/products/${id}`, data);
  },

  delete: async (id: number) => {
    return api.delete(`/products/${id}`);
  },
};
