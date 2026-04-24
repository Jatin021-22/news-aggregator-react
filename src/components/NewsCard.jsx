const fallbackImage =
  'https://images.unsplash.com/photo-1504711331083-9c895941bf81?auto=format&fit=crop&w=1200&q=80'

const formatTime = (dateValue) => {
  if (!dateValue) return 'Unknown publish time'

  return new Date(dateValue).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

const NewsCard = ({ article }) => {
  return (
    <article className="group animate-floatIn overflow-hidden rounded-3xl border border-white/70 bg-white/90 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-float">
      <img
        src={article.imageUrl || fallbackImage}
        alt={article.title}
        className="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        loading="lazy"
      />

      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {article.source}
          </span>
          <time className="text-xs text-slate-500">{formatTime(article.publishedAt)}</time>
        </div>

        <h3 className="max-h-14 overflow-hidden text-lg font-semibold leading-snug text-slate-900">
          {article.title}
        </h3>
        <p className="max-h-16 overflow-hidden text-sm leading-relaxed text-slate-600">
          {article.description}
        </p>

        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-3.5 py-2 text-sm font-medium text-white transition duration-200 hover:shadow-md"
        >
          Read More →
        </a>
      </div>
    </article>
  )
}

export default NewsCard
