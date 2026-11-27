import { APIResponse } from '@playwright/test';
import { ApiClient } from './ApiClient';

export class AuthClient extends ApiClient {
  login(username: string, password: string): Promise<APIResponse> {
    return this.post('/auth/login', { username, password, expiresInMins: 30 });
  }

  me(): Promise<APIResponse> {
    return this.get('/auth/me');
  }
}
