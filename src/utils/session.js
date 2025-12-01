const prefix = 'app_'

export const session = {
  set(key, value, { storage = 'local' } = {}) {
    const payload = typeof value === 'string' ? value : JSON.stringify(value)
    if (storage === 'session') sessionStorage.setItem(prefix + key, payload)
    else localStorage.setItem(prefix + key, payload)
  },
  get(key, { storage = 'local', parse = true } = {}) {
    const val = (storage === 'session' ? sessionStorage : localStorage).getItem(prefix + key)
    if (!val) return null
    if (!parse) return val
    try { return JSON.parse(val) } catch (e) { return val }
  },
  remove(key, { storage = 'local' } = {}) {
    if (storage === 'session') sessionStorage.removeItem(prefix + key)
    else localStorage.removeItem(prefix + key)
  },
  clearAll() {
    // only clear keys with prefix
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith(prefix)) localStorage.removeItem(k)
    })
    Object.keys(sessionStorage).forEach(k => {
      if (k.startsWith(prefix)) sessionStorage.removeItem(k)
    })
  }
}
