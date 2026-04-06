export function formatAuthorName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatLifespan(birthYear: number | null, deathYear: number | null): string {
  if (!birthYear) return ''
  if (deathYear) return `${birthYear}–${deathYear}`
  return `b. ${birthYear}`
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trimEnd() + '...'
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : (plural ?? singular + 's')
}
