import { articles, type Article } from './articles'

export const CATEGORIES = [
  { slug: 'politica', label: 'Política', description: 'Decisões de governo, políticas públicas e propostas em discussão.' },
  { slug: 'dinheiro-publico', label: 'Dinheiro público', description: 'Orçamento, emendas e decisões sobre o uso dos recursos públicos.' },
  { slug: 'congresso', label: 'Congresso', description: 'Projetos, votações e a tramitação das propostas na Câmara e no Senado.' },
  { slug: 'justica', label: 'Justiça', description: 'Casos judiciais, decisões dos tribunais e seus desdobramentos.' },
  { slug: 'stf', label: 'STF', description: 'Julgamentos e decisões do Supremo Tribunal Federal, com o andamento de cada caso.' },
  { slug: 'esporte', label: 'Esporte', description: 'Resultados, competições e notícias dos clubes e das seleções.' },
  { slug: 'tecnologia', label: 'Tecnologia', description: 'Energia, mercados digitais e mudanças tecnológicas que afetam o dia a dia.' },
] as const

type CategorySlug = (typeof CATEGORIES)[number]['slug']

export function categoryPath(slug: string) { return '/categoria/' + slug }
export function getCategory(slug: string) { return CATEGORIES.find((item) => item.slug === slug) }

const congressStories = new Set([
  'ajuste-fiscal-emendas',
  'cide-digital-compras-online',
  'mp-ministerio-seguranca-publica',
  'pl-big-techs-cade',
  'maioridade-penal-16-anos',
])

function categoryMatches(slug: CategorySlug, article: Article) {
  if (slug === 'congresso') return congressStories.has(article.slug) || article.category.includes('CONGRESSO')
  if (slug === 'politica') return article.category.includes('POLÍTICA') || article.slug === 'maioridade-penal-16-anos'
  return article.category.split('/').map((tag) => tag.trim()).includes({
    'dinheiro-publico': 'DINHEIRO PÚBLICO', stf: 'STF', justica: 'JUSTIÇA', esporte: 'ESPORTE', tecnologia: 'TECNOLOGIA',
  }[slug])
}

export function newestFirst(items: readonly Article[]) {
  return [...items].sort((a, b) => b.date.localeCompare(a.date) || (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '') || a.title.localeCompare(b.title, 'pt-BR'))
}

export function articlesByCategory(slug: string) {
  const category = getCategory(slug)
  return category ? newestFirst(articles.filter((item) => categoryMatches(category.slug, item))) : []
}

export function articleCategories(article: Article): string[] {
  const primary = article.category.split('/').map((tag) => tag.trim())
  const overlap = CATEGORIES
    .filter(({ slug }) => categoryMatches(slug, article))
    .map(({ label }) => label.toLocaleUpperCase('pt-BR'))
  return Array.from(new Set([...primary, ...overlap]))
}
