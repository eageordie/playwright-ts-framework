export interface User {
  username: string;
  password: string;
}

// Public test accounts of the demo shop
const PASSWORD = process.env.UI_PASSWORD ?? 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
  problem: { username: 'problem_user', password: PASSWORD },
  invalid: { username: 'unknown_user', password: 'wrong_password' },
} satisfies Record<string, User>;
