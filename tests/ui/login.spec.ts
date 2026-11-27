import { test, expect } from '@fixtures/index';
import { users } from '@data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('standard user lands on the products page @smoke', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked out user sees an error', async ({ loginPage, page }) => {
    await loginPage.login(users.lockedOut);

    await expect(loginPage.error).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('wrong credentials are rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalid);

    await expect(loginPage.error).toContainText('Username and password do not match');
  });

  const emptyFields = [
    { case: 'empty username', user: { username: '', password: 'secret_sauce' }, error: 'Username is required' },
    { case: 'empty password', user: { username: 'standard_user', password: '' }, error: 'Password is required' },
  ];

  for (const { case: name, user, error } of emptyFields) {
    test(`validation: ${name}`, async ({ loginPage }) => {
      await loginPage.login(user);
      await expect(loginPage.error).toContainText(error);
    });
  }

  test('protected page redirects to login without a session', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.error).toContainText("You can only access '/inventory.html' when you are logged in");
  });
});
