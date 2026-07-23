import React from 'react'
import { useTranslation } from 'react-i18next'

const posts = [
  {
    id: 1,
    title: 'Top 5 Smartphones of 2025',
    date: 'July 10, 2026',
    excerpt:
      'Discover the most powerful devices hitting the market this year...',
    img: 'https://images.unsplash.com/photo-1625467096769-fefb5ebdb54c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODN8fHBob25lc3xlbnwwfHwwfHx8MA%3D%3D',
  },
  {
    id: 2,
    title: 'Why OLED Monitors are better',
    date: 'July 05, 2026',
    excerpt:
      'Everything you need to know about the latest display technology...',
    img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
  },
  {
    id: 3,
    title: 'The Future of Smart Homes',
    date: 'June 28, 2026',
    excerpt:
      'How AI is changing the way we live and interact with our homes...',
    img: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=500',
  },
]

export default function Blog() {
  const { t } = useTranslation()
  return (
    <div className="max-w-6xl mx-auto py-10 lg:py-20 px-10 font-saira">
      <h1 className="text-3xl lg:text-4xl dark:text-text-dark font-bold mb-12 lg:-ml-8">
        {t('pages.blog.title')}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div key={post.id} className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl mb-4">
              <img
                src={post.img}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <span className="text-primary text-xs font-bold uppercase font-narrow italic">
              {post.date}
            </span>
            <h3 className="text-xl font-bold mt-2 dark:text-text-dark group-hover:text-primary transition-colors">
              {post.title}
            </h3>
            <p className="text-gray-500 mt-2 text-md dark:text-text-dark/40 font-narrow whitespace-break-spaces">
              {post.excerpt}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
