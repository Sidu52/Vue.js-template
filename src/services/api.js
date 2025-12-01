/**
 * Axios instance with dynamic API base path.
 * Use the `API_BASE_URL` constant from /src/config/constants.js
 */

import axios from 'axios'
import { API } from '../config/constants'

const apiClient = axios.create({
  baseURL: API.BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
})

// Request interceptor (example)
apiClient.interceptors.request.use(config => {
  // attach auth token if exists
  const token = localStorage.getItem('auth_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default apiClient
