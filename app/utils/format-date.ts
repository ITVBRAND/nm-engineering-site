const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
})

export function formatPostDate(iso: string): { display: string, datetime: string } {
  const date = new Date(iso)
  const display = dateFormatter.format(date)
  const datetime = date.toISOString().slice(0, 10)
  return { display, datetime }
}