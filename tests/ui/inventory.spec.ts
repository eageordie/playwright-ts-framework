import { test, expect } from '@fixtures/index';
import { products } from '@data/products';

test.describe('Products page', () => {
  test('sorting by name Z to A', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');

    const names = await loggedIn.names();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('sorting by price low to high', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');

    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorting by price high to low', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');

    const prices = await loggedIn.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('cart badge follows add and remove @smoke', async ({ loggedIn }) => {
    await loggedIn.addToCart(products.backpack, products.bikeLight);
    await expect(loggedIn.cartBadge).toHaveText('2');

    await loggedIn.removeFromCart(products.backpack);
    await expect(loggedIn.cartBadge).toHaveText('1');

    await loggedIn.removeFromCart(products.bikeLight);
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  test('cart content survives a page reload', async ({ loggedIn, cartPage, page }) => {
    await loggedIn.addToCart(products.fleeceJacket);
    await page.reload();

    await expect(loggedIn.cartBadge).toHaveText('1');
    await loggedIn.openCart();
    expect(await cartPage.names()).toEqual([products.fleeceJacket]);
  });
});
