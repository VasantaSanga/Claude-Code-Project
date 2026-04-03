import sanitizeHtml from 'sanitize-html';

export function sanitizeText(value: string): string {
  return sanitizeHtml(value.trim(), { allowedTags: [], allowedAttributes: {} });
}

export function sanitizeObject<T extends Record<string, unknown>>(obj: T): T {
  const result = { ...obj } as Record<string, unknown>;
  for (const key of Object.keys(result)) {
    const value = result[key];
    if (typeof value === 'string') {
      result[key] = sanitizeText(value);
    }
  }
  return result as T;
}
