import { APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';

export interface CartItem {
  id: number;
  quantity: number;
}

export class CartsClient extends ApiClient {
  create(userId: number, products: CartItem[]): Promise<APIResponse> {
    return this.post('/carts/add', { userId, products });
  }

  byUser(userId: number): Promise<APIResponse> {
    return this.get(`/carts/user/${userId}`);
  }
}
