import PageHeader from './PageHeader'
import SummaryCard from './SummaryCard'
import CategoryIcon from './CategoryIcon'

function Categories({
  darkMode,
  onToggleTheme,
  categories = [],
  transactions = [],
  onOpenAddCategoryModal,
  onEditCategory,
  onDeleteCategory,
}) {
  const incomeCategories = categories.filter((category) => category.type === 'income')
  const expenseCategories = categories.filter((category) => category.type === 'expense')

  const getTransactionCount = (category) =>
    transactions.filter(
      (transaction) =>
        transaction.type === category.type &&
        transaction.category === category.name
    ).length

  const renderCategorySection = (title, description, items, type) => {
    const isIncome = type === 'income'

    return (
      <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
              {title}
            </h2>
            <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
              {description}
            </p>
          </div>
          <span
            className={`shrink-0 rounded px-2.5 py-1 text-xs font-medium ${
              isIncome
                ? 'bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
                : 'bg-[#D97757]/10 text-[#B4533C] dark:text-[#F09A7E]'
            }`}
          >
            {items.length} {items.length === 1 ? 'category' : 'categories'}
          </span>
        </div>

        {items.length === 0 ? (
          <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-dashed border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-4 py-8 text-center">
            <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
              No {type} categories found.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((category) => {
              const usageCount = getTransactionCount(category)

              return (
                <div
                  key={category.id}
                  className="theme-transition flex items-center justify-between gap-3 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA]/60 dark:bg-[#111720] p-3.5 hover:border-[#26966F]/40 hover:bg-[#F7F8FA] dark:hover:bg-[#161E29]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                        isIncome
                          ? 'bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
                          : 'bg-[#D97757]/10 text-[#B4533C] dark:text-[#F09A7E]'
                      }`}
                    >
                      <CategoryIcon icon={category.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="truncate text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                          {category.name}
                        </p>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                            category.isDefault
                              ? 'bg-[#E8EBEF] dark:bg-[#26303F] text-[#7B8493] dark:text-[#9CA3AF]'
                              : 'bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
                          }`}
                        >
                          {category.isDefault ? 'Built-in' : 'Custom'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                        {usageCount} {usageCount === 1 ? 'transaction' : 'transactions'}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    {!category.isDefault && (
                      <button
                        type="button"
                        onClick={() => onEditCategory(category)}
                        aria-label={`Edit ${category.name}`}
                        title="Edit category"
                        className="theme-transition cursor-pointer rounded-md border border-transparent p-1.5 text-[#7B8493] dark:text-[#9CA3AF] hover:border-[#E8EBEF] dark:hover:border-[#26303F] hover:bg-[#FFFFFF] dark:hover:bg-[#171E28] hover:text-[#202938] dark:hover:text-[#F3F4F6]"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onDeleteCategory(category)}
                      aria-label={`Delete ${category.name}`}
                      title={
                        category.isDefault
                          ? 'Built-in category cannot be deleted'
                          : 'Delete category'
                      }
                      className={`theme-transition cursor-pointer rounded-md border border-transparent p-1.5 ${
                        category.isDefault
                          ? 'text-[#7B8493]/60 dark:text-[#9CA3AF]/60 hover:bg-[#FFFFFF] dark:hover:bg-[#171E28] hover:text-[#7B8493] dark:hover:text-[#9CA3AF]'
                          : 'text-[#7B8493] dark:text-[#9CA3AF] hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400'
                      }`}
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    )
  }

  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          title="Categories"
          subtitle="Organize your income and expenses by category."
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
          action={
            <button
              type="button"
              onClick={onOpenAddCategoryModal}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md bg-[#26966F] px-3.5 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-[#1F7D5C]"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Add Category</span>
            </button>
          }
        />

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <SummaryCard
            title="Total Categories"
            amount={categories.length}
            description="Active income & expense categories"
            badge="Total"
          />
          <SummaryCard
            title="Income Categories"
            amount={incomeCategories.length}
            description="Categories for incoming funds"
            variant="income"
          />
          <SummaryCard
            title="Expense Categories"
            amount={expenseCategories.length}
            description="Categories for spending"
            variant="expense"
          />
        </section>

        {renderCategorySection(
          'Income Categories',
          'Categories used when recording income transactions.',
          incomeCategories,
          'income'
        )}

        {renderCategorySection(
          'Expense Categories',
          'Categories used when recording expense transactions.',
          expenseCategories,
          'expense'
        )}
      </div>
    </main>
  )
}

export default Categories
