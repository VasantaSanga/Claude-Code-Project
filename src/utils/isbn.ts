export function validateIsbn(isbn: string): boolean {
  const digits = isbn.replace(/\D/g, '');
  if (digits.length !== 13) return false;

  const sum = digits
    .split('')
    .reduce((acc, digit, i) => acc + parseInt(digit, 10) * (i % 2 === 0 ? 1 : 3), 0);

  return sum % 10 === 0;
}
