import { test, expect } from '@fixtures/index';
import { products, TAX_RATE } from '@data/products';
import { newCustomer } from '@data/customers';

test.describe('Checkout', () => {
  test('order with two items is completed @smoke', async ({ loggedIn, cartPage, checkoutPage, page }) => {
    await loggedIn.addToCart(products.backpack, products.onesie);
    await loggedIn.openCart();
    expect(await cartPage.names()).toEqual([products.backpack, products.onesie]);

    await cartPage.checkout();
    await checkoutPage.fillCustomer(newCustomer());
    await expect(page).toHaveURL(/checkout-step-two/);

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(loggedIn.cartBadge).toBeHidden();
  });

  test('summary: item total, tax and total add up', async ({ loggedIn, cartPage, checkoutPage }) => {
    const items = [products.backpack, products.boltTShirt, products.bikeLight];
    let expectedSubtotal = 0;
    for (const item of items) {
      expectedSubtotal += await loggedIn.priceOf(item);
    }

    await loggedIn.addToCart(...items);
    await loggedIn.openCart();
    await cartPage.checkout();
    await checkoutPage.fillCustomer(newCustomer());

    const subtotal = await checkoutPage.amount(checkoutPage.subtotal);
    const tax = await checkoutPage.amount(checkoutPage.tax);
    const total = await checkoutPage.amount(checkoutPage.total);

    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(tax).toBeCloseTo(Math.round(subtotal * TAX_RATE * 100) / 100, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  const missing = [
    { field: 'first name', customer: newCustomer({ firstName: '' }), error: 'First Name is required' },
    { field: 'last name', customer: newCustomer({ lastName: '' }), error: 'Last Name is required' },
    { field: 'postal code', customer: newCustomer({ postalCode: '' }), error: 'Postal Code is required' },
  ];

  for (const { field, customer, error } of missing) {
    test(`customer form requires ${field}`, async ({ loggedIn, cartPage, checkoutPage }) => {
      await loggedIn.addToCart(products.backpack);
      await loggedIn.openCart();
      await cartPage.checkout();
      await checkoutPage.fillCustomer(customer);

      await expect(checkoutPage.error).toContainText(error);
    });
  }
});
