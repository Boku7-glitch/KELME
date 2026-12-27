/** An error whose message is safe to show to the customer. */
export class UserError extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
    this.name = 'UserError';
  }
}
