import { APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';
import { Product } from './types';

export class ProductsClient extends ApiClient {
  list(limit = 30, skip = 0): Promise<APIResponse> {
    return this.get('/products', { limit, skip });
  }

  byId(id: number): Promise<APIResponse> {
    return this.get(`/products/${id}`);
  }

  search(query: string): Promise<APIResponse> {
    return this.get('/products/search', { q: query });
  }

  byCategory(category: string): Promise<APIResponse> {
    return this.get(`/products/category/${category}`);
  }

  add(product: Partial<Product>): Promise<APIResponse> {
    return this.post('/products/add', product);
  }

  update(id: number, fields: Partial<Product>): Promise<APIResponse> {
    return this.put(`/products/${id}`, fields);
  }

  remove(id: number): Promise<APIResponse> {
    return this.delete(`/products/${id}`);
  }
}
