export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

let counter = 0;

export function newCustomer(overrides: Partial<Customer> = {}): Customer {
  counter += 1;
  return {
    firstName: `Test${counter}`,
    lastName: 'Customer',
    postalCode: String(10000 + Math.floor(Math.random() * 89999)),
    ...overrides,
  };
}
