export const DEFAULT_CATEGORIES = [
  { id: 'default-income-salary', name: 'Salary', type: 'income', icon: 'wallet', isDefault: true },
  { id: 'default-income-freelance', name: 'Freelance', type: 'income', icon: 'briefcase', isDefault: true },
  { id: 'default-income-business', name: 'Business', type: 'income', icon: 'building', isDefault: true },
  { id: 'default-income-investments', name: 'Investments', type: 'income', icon: 'trending', isDefault: true },
  { id: 'default-income-gift', name: 'Gift', type: 'income', icon: 'gift', isDefault: true },
  { id: 'default-income-other', name: 'Other Income', type: 'income', icon: 'tag', isDefault: true },
  { id: 'default-expense-food', name: 'Food', type: 'expense', icon: 'utensils', isDefault: true },
  { id: 'default-expense-shopping', name: 'Shopping', type: 'expense', icon: 'shopping', isDefault: true },
  { id: 'default-expense-transportation', name: 'Transportation', type: 'expense', icon: 'car', isDefault: true },
  { id: 'default-expense-bills', name: 'Bills', type: 'expense', icon: 'receipt', isDefault: true },
  { id: 'default-expense-entertainment', name: 'Entertainment', type: 'expense', icon: 'film', isDefault: true },
  { id: 'default-expense-health', name: 'Health', type: 'expense', icon: 'heart', isDefault: true },
  //{ id: 'default-expense-education', name: 'Education', type: 'expense', icon: 'book', isDefault: true },
  //{ id: 'default-expense-travel', name: 'Travel', type: 'expense', icon: 'plane', isDefault: true },
  //{ id: 'default-expense-other', name: 'Other Expenses', type: 'expense', icon: 'tag', isDefault: true },
]

export const CATEGORY_ICON_OPTIONS = [
  { id: 'tag', label: 'Tag' },
  { id: 'wallet', label: 'Wallet' },
  { id: 'briefcase', label: 'Work' },
  { id: 'building', label: 'Business' },
  { id: 'trending', label: 'Growth' },
  { id: 'gift', label: 'Gift' },
  { id: 'utensils', label: 'Food' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'car', label: 'Transport' },
  { id: 'receipt', label: 'Bills' },
  { id: 'film', label: 'Media' },
  { id: 'heart', label: 'Health' },
  { id: 'book', label: 'Education' },
  { id: 'plane', label: 'Travel' },
]

export function hasDuplicateCategoryName(categories, name, type, excludeId = null) {
  const normalizedName = name.trim().toLowerCase()
  return categories.some(
    (category) =>
      category.type === type &&
      category.id !== excludeId &&
      category.name.trim().toLowerCase() === normalizedName
  )
}
