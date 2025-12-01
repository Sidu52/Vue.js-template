/**
 * Centralized constants, dynamic PATHs and API routes.
 * Change these in one place for the whole app.
 */

export const API = {
  // change at build time or runtime as needed
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com'
}

export const PATHS = {
  LOGIN: '/login',
  DASHBOARD: '/',
  USERS: '/users'
}
