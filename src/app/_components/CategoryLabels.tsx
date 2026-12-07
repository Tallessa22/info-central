import type { Article } from '@/lib/articles'
import { articleCategories } from '@/lib/categories'

export default function CategoryLabels({ article }: { article: Article }) {
  return <span className="category-labels" aria-label="Editorias da matéria">
    {articleCategories(article).map((label, index) => <span className={index === 0 ? 'primary-label' : 'secondary-label'} key={label}>{label}</span>)}
  </span>
}
