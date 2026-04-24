import axios from 'axios'

const BASE_URL = 'https://newsapi.org/v2'
const API_KEY = import.meta.env.VITE_NEWS_API_KEY

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})

const normalizeArticle = (article) => ({
  id: article.url,
  title: article.title ?? 'Untitled story',
  description: article.description ?? 'No description available for this story.',
  imageUrl: article.urlToImage ?? '',
  source: article.source?.name ?? 'Unknown source',
  publishedAt: article.publishedAt,
  url: article.url,
})

const ensureApiKey = () => {
  if (!API_KEY) {
    throw new Error('Missing API key. Add VITE_NEWS_API_KEY in your .env file.')
  }
}

const fetchNews = async (params) => {
  ensureApiKey()
  const { data } = await api.get('/top-headlines', {
    params: {
      apiKey: API_KEY,
      language: 'en',
      pageSize: 24,
      ...params,
    },
  })
  return (data.articles ?? []).map(normalizeArticle)
}

export const fetchTopNews = async () => fetchNews({ country: 'us' })

export const fetchCategoryNews = async (category) =>
  fetchNews({ country: 'us', category })

export const searchNews = async (query) => {
  ensureApiKey()
  const { data } = await api.get('/everything', {
    params: {
      apiKey: API_KEY,
      q: query,
      language: 'en',
      sortBy: 'publishedAt',
      pageSize: 24,
    },
  })
  return (data.articles ?? []).map(normalizeArticle)
}
