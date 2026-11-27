import { test, expect } from '@fixtures/index';
import { Cart, Product } from '@api/types';

test.describe('Carts API', () => {
  test('cart totals match product prices and quantities', async ({ cartsApi, productsApi }) => {
    const items = [
      { id: 1, quantity: 2 },
      { id: 5, quantity: 1 },
    ];

    const res = await cartsApi.create(1, items);
    expect(res.status()).toBe(201);
    const cart: Cart = await res.json();

    expect(cart.userId).toBe(1);
    expect(cart.totalProducts).toBe(items.length);
    expect(cart.totalQuantity).toBe(3);

    // every line is priced from the product catalogue
    let expectedTotal = 0;
    for (const item of items) {
      const product: Product = await (await productsApi.byId(item.id)).json();
      const line = cart.products.find((p) => p.id === item.id);

      expect(line?.price).toBe(product.price);
      expect(line?.total).toBeCloseTo(product.price * item.quantity, 2);
      expectedTotal += product.price * item.quantity;
    }
    expect(cart.total).toBeCloseTo(expectedTotal, 2);
  });

  test('carts of a user belong to that user', async ({ cartsApi }) => {
    const res = await cartsApi.byUser(33);
    expect(res.status()).toBe(200);

    const body: { carts: Cart[] } = await res.json();
    for (const cart of body.carts) {
      expect(cart.userId).toBe(33);
    }
  });

  test('cart for an unknown user is rejected', async ({ cartsApi }) => {
    const res = await cartsApi.create(100000, [{ id: 1, quantity: 1 }]);
    expect(res.status()).toBe(404);
  });
});
