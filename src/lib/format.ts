const options = { timeZone: 'UTC' } as const

export function longDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { ...options, day: 'numeric', month: 'long', year: 'numeric' })
}

export function shortDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { ...options, day: 'numeric', month: 'short', year: 'numeric' })
}
