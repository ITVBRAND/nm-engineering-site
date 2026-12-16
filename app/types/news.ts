export type NewsCategoryOption = {
  id: number
  name: string
  slug: string
}

export type NewsCard = {
  id: number
  slug: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
  dateDisplay: string
  dateIso: string
  label: string
  href: string
}

export type NewsArticle = NewsCard & {
  contentHtml: string
}