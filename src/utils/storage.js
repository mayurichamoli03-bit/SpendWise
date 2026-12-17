import { DEFAULT_CATEGORIES } from './categories'

export const STORAGE_KEYS = {
  TRANSACTIONS: 'spendwise_transactions',
  CATEGORIES: 'spendwise_categories',
  THEME: 'spendwise_theme',
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function readStorageItem(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function loadTransactions() {
  try {
    const raw = readStorageItem(STORAGE_KEYS.TRANSACTIONS)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    const seenIds = new Set()
    return parsed
      .filter((item) => {
        if (
          !isPlainObject(item) ||
          !(
            typeof item.id === 'number' ||
            (typeof item.id === 'string' && item.id.trim() !== '')
          ) ||
          (item.type !== 'income' && item.type !== 'expense')
        ) {
          return false
        }

        const idKey = String(item.id)
        if (seenIds.has(idKey)) {
          return false
        }
        seenIds.add(idKey)
        return true
      })
      .map((item) => {
        const parsedAmount = Number(item.amount)
        const roundedAmount = Math.round(parsedAmount * 100) / 100
        return {
          ...item,
          title: typeof item.title === 'string' && item.title.trim() !== '' ? item.title : 'Untitled',
          amount: Number.isFinite(roundedAmount) ? roundedAmount : 0,
          category:
            typeof item.category === 'string' && item.category.trim() !== ''
              ? item.category
              : 'Other',
          date: typeof item.date === 'string' ? item.date.trim() : '',
        }
      })
      .filter((item) => item.amount > 0)
  } catch {
    return []
  }
}

export function loadCategories() {
  try {
    const raw = readStorageItem(STORAGE_KEYS.CATEGORIES)
    if (!raw) {
      return DEFAULT_CATEGORIES.map((item) => ({ ...item }))
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return DEFAULT_CATEGORIES.map((item) => ({ ...item }))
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
      return DEFAULT_CATEGORIES.map((item) => ({ ...item }))
    }

    const defaultById = new Map(DEFAULT_CATEGORIES.map((item) => [item.id, item]))
    const seenIds = new Set()
    const seenKeys = new Set(
      DEFAULT_CATEGORIES.map((item) => `${item.type}:${item.name.trim().toLowerCase()}`)
    )
    const customCategories = []

    validCategories.forEach((item) => {
      const normalizedName = item.name.trim()
      const nameKey = `${item.type}:${normalizedName.toLowerCase()}`
      if (seenIds.has(item.id) || defaultById.has(item.id) || seenKeys.has(nameKey)) {
        seenIds.add(item.id)
        return
      }

      seenIds.add(item.id)
      seenKeys.add(nameKey)
      customCategories.push({
        ...item,
        name: normalizedName,
        icon: typeof item.icon === 'string' && item.icon.trim() !== '' ? item.icon : 'tag',
        isDefault: false,
      })
    })

    const defaults = DEFAULT_CATEGORIES.map((item) => ({ ...item }))
    return [...defaults, ...customCategories]
  } catch {
    return DEFAULT_CATEGORIES.map((item) => ({ ...item }))
  }
}

export function loadTheme() {
  try {
    const raw = readStorageItem(STORAGE_KEYS.THEME)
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
