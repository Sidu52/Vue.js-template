/**
 * Pinia store setup with an example global store.
 */

import { defineStore } from 'pinia'
import { session } from '../utils/session'

export const useGlobalStore = defineStore('global', {
  state: () => ({
    user: session.get('user') || null,
    theme: 'light',
    loading: false
  }),
  actions: {
    setUser(u) {
      this.user = u
      session.set('user', u)
    },
    logout() {
      this.user = null
      session.remove('user')
    },
    setTheme(t) {
      this.theme = t
      // write CSS var
      if (t === 'dark') {
        document.documentElement.style.setProperty('--color-primary', '#0f172a')
        document.documentElement.style.setProperty('--color-accent', '#7c3aed')
      } else {
        document.documentElement.style.setProperty('--color-primary', '#1f2937')
        document.documentElement.style.setProperty('--color-accent', '#3b82f6')
      }
    }
  }
})
