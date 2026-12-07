import type { Article } from './articles'

const timeZone = 'America/Sao_Paulo'
const day = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long', timeZone })
const clock = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone })

export function editorialTimestamp(article: Article) {
  return article.publishedAt ?? article.date
}

export function displayTimestamp(value: string) {
  const hasTime = value.includes('T')
  const date = new Date(hasTime ? value : value + 'T12:00:00Z')
  return day.format(date) + (hasTime ? ', às ' + clock.format(date) : '')
}

const localDay = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone,
})

export function publicationDay(article: Article) {
  const value = editorialTimestamp(article)
  if (!value.includes('T')) return value
  const parts = localDay.formatToParts(new Date(value))
  return ['year', 'month', 'day'].map((key) => parts.find(({ type }) => type === key)?.value).join('-')
}
