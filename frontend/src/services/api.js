
import axios from 'axios'

const API_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

const BASE_URL = `${API_URL.replace(/\/+$/, '')}${API_URL.replace(/\/+$/, '').endsWith('/api') ? '/' : '/api/'}`

const api = axios.create({
  baseURL: BASE_URL,
})

// Queue requests while a token refresh is in progress.
let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach((request) => {
    if (error) {
      request.reject(error)
    } else {
      request.resolve(token)
    }
  })

  failedQueue = []
}

// Attach access token to protected admin APIs.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')

  if (token && config.url?.includes('manage/')) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Automatically refresh expired access tokens.
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      !originalRequest.url?.includes('manage/') ||
      originalRequest._retry
    ) {
      return Promise.reject(error)
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject })
      }).then((token) => {
        originalRequest.headers.Authorization = `Bearer ${token}`
        return api(originalRequest)
      })
    }

    const refreshToken = localStorage.getItem('refreshToken')

    if (!refreshToken) {
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      window.location.href = '/admin/login'

      return Promise.reject(error)
    }

    originalRequest._retry = true
    isRefreshing = true

    try {
      const response = await axios.post(
        `${BASE_URL}auth/refresh/`,
        {
          refresh: refreshToken,
        }
      )

      const newAccessToken = response.data.access

      localStorage.setItem('accessToken', newAccessToken)

      if (response.data.refresh) {
        localStorage.setItem('refreshToken', response.data.refresh)
      }

      processQueue(null, newAccessToken)

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

      return api(originalRequest)
    } catch (refreshError) {
      processQueue(refreshError, null)

      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')

      window.location.href = '/admin/login'

      return Promise.reject(refreshError)
    } finally {
      isRefreshing = false
    }
  }
)

export default api
