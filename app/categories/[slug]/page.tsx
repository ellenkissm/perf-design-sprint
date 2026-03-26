import { CategoryDetail } from '@/components/category-detail'
import { categories } from '@/lib/mockData'

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }))
}

interface CategoryPageProps {
  params: {
    slug: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  return <CategoryDetail slug={params.slug} />
}
