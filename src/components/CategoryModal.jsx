import { useEffect, useState } from 'react'
import {
  CATEGORY_ICON_OPTIONS,
  hasDuplicateCategoryName,
} from '../utils/categories'
import CategoryIcon from './CategoryIcon'

function CategoryModal({
  categories = [],
  editingCategory = null,
  onClose,
  onAddCategory,
  onUpdateCategory,
}) {
  const isEditMode = Boolean(editingCategory)

  const [name, setName] = useState(editingCategory?.name ?? '')
  const [type, setType] = useState(editingCategory?.type ?? 'expense')
  const [icon, setIcon] = useState(editingCategory?.icon ?? 'tag')
  const [errors, setErrors] = useState({})

  const resetForm = () => {
    setName('')
    setType('expense')
    setIcon('tag')
    setErrors({})
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    const trimmedName = name.trim()

    if (!trimmedName) {
      newErrors.name = 'Category name cannot be empty.'
    } else if (
      hasDuplicateCategoryName(
        categories,
        trimmedName,
        type,
        editingCategory?.id ?? null
      )
    ) {
      newErrors.name = `An ${type} category with this name already exists.`
    }

    if (type !== 'income' && type !== 'expense') {
      newErrors.type = 'Please select a category type.'
    }

    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const payload = {
      name: name.trim(),
      type,
      icon,
    }

    if (isEditMode && onUpdateCategory) {
      onUpdateCategory({
        id: editingCategory.id,
        ...payload,
      })
    } else if (onAddCategory) {
      onAddCategory(payload)
    }

    resetForm()
    onClose()
  }

  const getInputClass = (hasError) =>
    `theme-transition mt-1.5 w-full rounded-md border ${
      hasError
        ? 'border-red-500 dark:border-red-400'
        : 'border-[#E8EBEF] dark:border-[#26303F] focus:border-[#26966F]'
    } bg-[#FFFFFF] dark:bg-[#111720] px-3 py-2 text-sm text-[#202938] dark:text-[#F3F4F6] placeholder-[#7B8493] dark:placeholder-[#9CA3AF] focus:outline-none`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose()
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-modal-heading"
    >
      <div className="theme-transition w-full max-w-md max-h-[90vh] overflow-y-auto rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-md">
        <div className="flex items-center justify-between gap-4 border-b border-[#E8EBEF] dark:border-[#26303F] pb-4">
          <div>
            <h2
              id="category-modal-heading"
              className="text-lg font-semibold text-[#202938] dark:text-[#F3F4F6]"
            >
              {isEditMode ? 'Edit Category' : 'Add Category'}
            </h2>
            <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
              {isEditMode
                ? 'Update your custom category details.'
                : 'Create a new category for income or expenses.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-md p-1.5 text-[#7B8493] dark:text-[#9CA3AF] transition-colors hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937] hover:text-[#202938] dark:hover:text-[#F3F4F6]"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="category-name"
              className="block text-sm font-medium text-[#202938] dark:text-[#F3F4F6]"
            >
              Category Name
            </label>
            <input
              id="category-name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                clearFieldError('name')
              }}
              placeholder="e.g., Groceries or Scholarship"
              className={getInputClass(errors.name)}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="category-type"
              className="block text-sm font-medium text-[#202938] dark:text-[#F3F4F6]"
            >
              Category Type
            </label>
            <select
              id="category-type"
              value={type}
              disabled={isEditMode}
              onChange={(event) => {
                setType(event.target.value)
                clearFieldError('type')
                clearFieldError('name')
              }}
              className={`${getInputClass(errors.type)} ${
                isEditMode ? 'cursor-not-allowed opacity-70' : ''
              }`}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            {isEditMode && (
              <p className="mt-1 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                Category type cannot be changed after creation.
              </p>
            )}
            {errors.type && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.type}
              </p>
            )}
          </div>

          <div>
            <span className="block text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
              Icon (Optional)
            </span>
            <div className="mt-2 grid grid-cols-5 sm:grid-cols-7 gap-2">
              {CATEGORY_ICON_OPTIONS.map((option) => {
                const isSelected = icon === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setIcon(option.id)}
                    aria-label={option.label}
                    title={option.label}
                    className={`theme-transition flex h-9 cursor-pointer items-center justify-center rounded-md border ${
                      isSelected
                        ? 'border-[#26966F] bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
                        : 'border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#111720] text-[#7B8493] dark:text-[#9CA3AF] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937] hover:text-[#202938] dark:hover:text-[#F3F4F6]'
                    }`}
                  >
                    <CategoryIcon icon={option.id} className="h-4 w-4" />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end sm:gap-3 border-t border-[#E8EBEF] dark:border-[#26303F] pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="theme-transition w-full sm:w-auto cursor-pointer rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-4 py-2.5 text-sm font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto cursor-pointer rounded-md bg-[#26966F] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F7D5C]"
            >
              {isEditMode ? 'Save Changes' : 'Add Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CategoryModal
