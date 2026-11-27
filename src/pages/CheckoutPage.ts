import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Customer } from '@data/customers';

export class CheckoutPage extends BasePage {
  protected readonly path = '/checkout-step-one.html';

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly error: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.firstName = this.byTestId('firstName');
    this.lastName = this.byTestId('lastName');
    this.postalCode = this.byTestId('postalCode');
    this.continueButton = this.byTestId('continue');
    this.finishButton = this.byTestId('finish');
    this.error = this.byTestId('error');
    this.subtotal = this.byTestId('subtotal-label');
    this.tax = this.byTestId('tax-label');
    this.total = this.byTestId('total-label');
    this.completeHeader = this.byTestId('complete-header');
  }

  async fillCustomer(customer: Partial<Customer>): Promise<void> {
    if (customer.firstName !== undefined) await this.firstName.fill(customer.firstName);
    if (customer.lastName !== undefined) await this.lastName.fill(customer.lastName);
    if (customer.postalCode !== undefined) await this.postalCode.fill(customer.postalCode);
    await this.continueButton.click();
  }

  /** Reads "Item total: $39.98" style labels as numbers. */
  async amount(label: Locator): Promise<number> {
    const text = await label.innerText();
    return Number(text.split('$')[1]);
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
