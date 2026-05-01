// Simple email validator used by App.tsx
// Exports both a named `isEmail` and a default export

export function isEmail(email: string): boolean {
  if (!email || typeof email !== "string") return false;
  const value = email.trim();
  // Basic RFC-5322-ish pattern: a@b.tld (keeps it simple and practical)
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(value);
}

export default isEmail;
