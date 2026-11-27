import { test as base } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { InventoryPage } from '@pages/InventoryPage';
import { CartPage } from '@pages/CartPage';
import { CheckoutPage } from '@pages/CheckoutPage';
import { AuthClient } from '@api/AuthClient';
import { ProductsClient } from '@api/ProductsClient';
import { CartsClient } from '@api/CartsClient';
import { users } from '@data/users';

interface Pages {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  /** Inventory page opened with the standard user already logged in. */
  loggedIn: InventoryPage;
}

interface Api {
  auth: AuthClient;
  productsApi: ProductsClient;
  cartsApi: CartsClient;
}

export const test = base.extend<Pages & Api>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),

  loggedIn: async ({ loginPage, inventoryPage }, use) => {
    await loginPage.open();
    await loginPage.login(users.standard);
    await inventoryPage.title.waitFor();
    await use(inventoryPage);
  },

  auth: async ({ request }, use) => use(new AuthClient(request)),
  productsApi: async ({ request }, use) => use(new ProductsClient(request)),
  cartsApi: async ({ request }, use) => use(new CartsClient(request)),
});

export { expect } from '@playwright/test';
