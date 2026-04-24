import { useCallback, useEffect, useMemo, useState } from 'react'
import Loader from '../components/Loader'
import Navbar from '../components/Navbar'
import NewsCard from '../components/NewsCard'
import Sidebar from '../components/Sidebar'
import { fetchCategoryNews, fetchTopNews, searchNews } from '../services/api'

const fallbackFeatureImage =
  'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1400&q=80'

const categories = [
  { label: 'General', value: 'general' },
  { label: 'Technology', value: 'technology' },
  { label: 'Sports', value: 'sports' },
  { label: 'Business', value: 'business' },
  { label: 'Health', value: 'health' },
]

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('general')
  const [articles, setArticles] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [activeQuery, setActiveQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const loadCategoryNews = useCallback(async (category) => {
    setIsLoading(true)
    setError('')
    try {
      const freshNews =
        category === 'general' ? await fetchTopNews() : await fetchCategoryNews(category)
      setArticles(freshNews)
    } catch (requestError) {
      setError(requestError.message || 'Unable to load news at this moment.')
      setArticles([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  const runSearch = useCallback(async (query) => {
    setIsLoading(true)
    setError('')
    try {
      const freshNews = await searchNews(query)
      setArticles(freshNews)
    } catch (requestError) {
      setError(requestError.message || 'Unable to search news right now.')
      setArticles([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const executeFetch = async () => {
      if (activeQuery) {
        await runSearch(activeQuery)
        return
      }
      await loadCategoryNews(activeCategory)
    }

    void executeFetch()
  }, [activeCategory, activeQuery, loadCategoryNews, runSearch])

  const onCategoryChange = (category) => {
    setActiveCategory(category)
    setActiveQuery('')
    setSearchInput('')
  }

  const onSearchSubmit = (event) => {
    event.preventDefault()
    const trimmedQuery = searchInput.trim()
    setActiveQuery(trimmedQuery)
  }

  // Instant client-side filtering while preserving fresh API fetch behavior.
  const visibleArticles = useMemo(() => {
    const liveTerm = searchInput.trim().toLowerCase()
    if (!liveTerm) return articles

    return articles.filter((article) => {
      const searchable = `${article.title} ${article.description} ${article.source}`.toLowerCase()
      return searchable.includes(liveTerm)
    })
  }, [articles, searchInput])

  const featuredArticle = visibleArticles[0]
  const remainingArticles = featuredArticle ? visibleArticles.slice(1) : visibleArticles

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar
        categories={categories}
        activeCategory={activeCategory}
        searchValue={searchInput}
        onSearchInput={setSearchInput}
        onSearchSubmit={onSearchSubmit}
        onCategoryChange={onCategoryChange}
      />

      <main className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-6 md:px-6">
        <Sidebar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={onCategoryChange}
        />

        <section className="flex-1 space-y-6">
          <div className="glass-panel rounded-3xl p-5 md:p-7">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-500">
              Live Intelligence Dashboard
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              {activeQuery ? `Search: "${activeQuery}"` : `${activeCategory} headlines`}
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-500">
              Latest stories fetched in real time whenever you open, switch category, or search.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
                {visibleArticles.length} stories visible
              </span>
              <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-600">
                Auto-fresh on every visit
              </span>
              <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-medium text-violet-600">
                
              </span>
            </div>
          </div>

          {isLoading && <Loader count={9} />}

          {!isLoading && error && (
            <div className="rounded-3xl border border-amber-100 bg-amber-50/70 p-4 text-sm text-amber-700">
              {error}
            </div>
          )}

          {!isLoading && !error && visibleArticles.length === 0 && (
            <div className="rounded-3xl border border-slate-200/70 bg-white/80 p-10 text-center text-slate-500 shadow-soft">
              No articles found for this selection.
            </div>
          )}

          {!isLoading && !error && visibleArticles.length > 0 && (
            <>
              {featuredArticle && (
                <article className="glass-panel animate-fadeIn overflow-hidden rounded-3xl p-4 md:p-5">
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <img
                      src={featuredArticle.imageUrl || fallbackFeatureImage}
                      alt={featuredArticle.title}
                      className="h-64 w-full rounded-2xl object-cover md:h-72"
                      loading="lazy"
                    />
                    <div className="flex flex-col justify-center">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-500">
                        Featured Story
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold leading-tight text-slate-900">
                        {featuredArticle.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {featuredArticle.description}
                      </p>
                      <a
                        href={featuredArticle.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-5 inline-flex w-fit items-center rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2.5 text-sm font-medium text-white transition duration-200 hover:shadow-md"
                      >
                        Open Featured Article →
                      </a>
                    </div>
                  </div>
                </article>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {remainingArticles.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  )
}

export default Home
