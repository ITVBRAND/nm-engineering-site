export type HomeJournalCard = {
  href: string
  image: string
  alt: string
  label: string
  date: string
  datetime: string
  title: string
  text: string
}

/** Static teaser cards until news archive is wired to WP `post`. */
export const homeJournalCards: HomeJournalCard[] = [
  {
    href: '/news',
    image: '/assets/img/post-cover.png',
    alt: 'Стендовые испытания двигателя',
    label: 'Разбор 01',
    date: '01.11.2026',
    datetime: '2026-11-01',
    title: 'Что показывают стендовые испытания двигателя после серии нагрузочных прогонов',
    text: 'Как испытания помогают оценивать поведение конструкции, выявлять ограничения и определять направления дальнейшей доработки.',
  },
  {
    href: '/news',
    image: '/assets/img/pr1.webp',
    alt: 'Экспериментальный V8',
    label: 'Разбор 02',
    date: '01.11.2026',
    datetime: '2026-11-01',
    title: 'Экспериментальный V8: как собирается конфигурация под задачу',
    text: 'Какие решения проверяются на опытном агрегате до того, как конфигурация фиксируется для повторного изготовления.',
  },
  {
    href: '/news',
    image: '/assets/img/pr3.webp',
    alt: 'Разработка коробки передач',
    label: 'Разбор 03',
    date: '01.11.2026',
    datetime: '2026-11-01',
    title: 'Разработка коробки передач: от схемы зацепления до сборки',
    text: 'Как механическая трансмиссия проходит путь от кинематической схемы до проверяемого узла.',
  },
]