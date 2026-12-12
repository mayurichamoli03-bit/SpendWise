import { useEffect, useState } from 'react'

function DeleteCategoryModal({
  category,
  categories = [],
  affectedTransactionsCount = 0,
  onCancel,
  onConfirm,
}) {
  const [replacementCategory, setReplacementCategory] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCancel()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  if (!category) {
    return null
  }

  const isIncome = category.type === 'income'
  const replacementOptions = categories.filter(
    (item) => item.type === category.type && item.id !== category.id
  )

  const handleConfirmClick = () => {
    if (affectedTransactionsCount > 0 && !replacementCategory) {
      setError('Please choose another category to reassign affected transactions.')
      return
    }

    onConfirm(category.id, replacementCategory)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onCancel()
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-category-heading"
    >
      <div className="theme-transition w-full max-w-md rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-6 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-600 dark:text-red-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <div>
            <h2
              id="delete-category-heading"
              className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]"
            >
              Delete Category
            </h2>
            <p className="mt-1 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
              Are you sure you want to delete this custom category?
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-3.5 py-2.5">
          <p className="truncate text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
            {category.name}
          </p>
          <span
            className={`shrink-0 rounded px-2 py-0.5 text-xs font-medium ${
              isIncome
                ? 'bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
                : 'bg-red-500/10 text-red-600 dark:text-red-400'
            }`}
          >
            {isIncome ? 'Income' : 'Expense'}
          </span>
        </div>

        {affectedTransactionsCount > 0 && (
          <div className="mt-4 rounded-md border border-amber-500/40 bg-amber-500/10 p-3.5">
            <p className="text-xs font-medium text-amber-800 dark:text-amber-300">
              {affectedTransactionsCount}{' '}
              {affectedTransactionsCount === 1 ? 'transaction uses' : 'transactions use'}{' '}
              this category. Please choose another {isIncome ? 'Income' : 'Expense'} category
              to reassign affected transactions before deleting.
            </p>

            <div className="mt-3">
              <label
                htmlFor="replacement-category"
                className="block text-xs font-medium text-[#202938] dark:text-[#F3F4F6]"
              >
                Reassign transactions to
              </label>
              <select
                id="replacement-category"
                value={replacementCategory}
                onChange={(event) => {
                  setReplacementCategory(event.target.value)
                  if (error) {
                    setError('')
                  }
                }}
                className="theme-transition mt-1.5 w-full rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#111720] px-3 py-2 text-sm text-[#202938] dark:text-[#F3F4F6] focus:border-[#26966F] focus:outline-none"
              >
                <option value="">Select a category</option>
                {replacementOptions.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
              {error && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="theme-transition cursor-pointer rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-4 py-2 text-sm font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmClick}
            className="cursor-pointer rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
          >
            {affectedTransactionsCount > 0 ? 'Delete & Reassign' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteCategoryModal
