import { DEFAULT_CATEGORIES } from './categories'

export const STORAGE_KEYS = {
  TRANSACTIONS: 'spendwise_transactions',
  CATEGORIES: 'spendwise_categories',
  THEME: 'spendwise_theme',
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function loadTransactions() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.filter(
      (item) =>
        isPlainObject(item) &&
        item.id !== undefined &&
        item.id !== null &&
        (item.type === 'income' || item.type === 'expense')
    )
  } catch {
    return []
  }
}

export function loadCategories() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.CATEGORIES)
    if (!raw) {
      return DEFAULT_CATEGORIES
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return DEFAULT_CATEGORIES
    }

    const validCategories = parsed.filter(
      (item) =>
        isPlainObject(item) &&
        typeof item.id === 'string' &&
        item.id.trim() !== '' &&
        typeof item.name === 'string' &&
        item.name.trim() !== '' &&
        (item.type === 'income' || item.type === 'expense')
    )

    if (validCategories.length === 0) {
      return DEFAULT_CATEGORIES
    }

    const existingIds = new Set(validCategories.map((item) => item.id))
    const missingDefaults = DEFAULT_CATEGORIES.filter(
      (item) => !existingIds.has(item.id)
    )

    return [...missingDefaults, ...validCategories]
  } catch {
    return DEFAULT_CATEGORIES
  }
}

export function loadTheme() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.THEME)
    if (!raw) {
      return false
    }

    const parsed = JSON.parse(raw)
    if (parsed === 'dark' || parsed === true) {
      return true
    }
    if (parsed === 'light' || parsed === false) {
      return false
    }
    return false
  } catch {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.THEME) === 'dark'
    } catch {
      return false
    }
  }
}

export function saveToStorage(key, value) {
  try {
    const serialized = JSON.stringify(value)
    if (window.localStorage.getItem(key) === serialized) {
      return
    }
    window.localStorage.setItem(key, serialized)
  } catch {
    // Ignore storage errors when storage is unavailable or full
  }
}
