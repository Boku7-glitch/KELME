/** Where to go after sign-in. Only pages of this site, so a link can't send people elsewhere. */
export function safeNext(value: unknown): string {
  return typeof value === 'string' && /^\/(?![/\\])[\w\-/]*$/.test(value) ? value : '/account';
}
