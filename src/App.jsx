import { useEffect, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import Categories from './components/Categories'
import Reports from './components/Reports'
import PlaceholderSection from './components/PlaceholderSection'
import AddTransactionModal from './components/AddTransactionModal'
import DeleteConfirmModal from './components/DeleteConfirmModal'
import CategoryModal from './components/CategoryModal'
import DeleteCategoryModal from './components/DeleteCategoryModal'
import {
  STORAGE_KEYS,
  loadCategories,
  loadTheme,
  loadTransactions,
  saveToStorage,
} from './utils/storage'

function App() {
  const [darkMode, setDarkMode] = useState(loadTheme)
  const [activeSection, setActiveSection] = useState('Dashboard')
  const [transactions, setTransactions] = useState(loadTransactions)
  const [categories, setCategories] = useState(loadCategories)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [deletingTransaction, setDeletingTransaction] = useState(null)
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [deletingCategory, setDeletingCategory] = useState(null)
  const [statusMessage, setStatusMessage] = useState(null)

  const showStatus = (text, variant = 'success') => {
    setStatusMessage({ text, variant })
  }

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions)
  }, [transactions])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CATEGORIES, categories)
  }, [categories])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.THEME, darkMode ? 'dark' : 'light')
  }, [darkMode])

  const isAnyModalOpen =
    isModalOpen || Boolean(deletingTransaction) || isCategoryModalOpen || Boolean(deletingCategory)

  useEffect(() => {
    if (!isAnyModalOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isAnyModalOpen])

  useEffect(() => {
    if (!statusMessage) {
      return undefined
    }

    const timerId = setTimeout(() => {
      setStatusMessage(null)
    }, 3000)

    return () => clearTimeout(timerId)
  }, [statusMessage])

  const handleToggleTheme = () => {
    setDarkMode((prevDarkMode) => !prevDarkMode)
  }

  const handleOpenAddModal = () => {
    setEditingTransaction(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (transaction) => {
    setEditingTransaction(transaction)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTransaction(null)
  }

  const handleAddTransaction = (transactionData) => {
    setTransactions((prevTransactions) => {
      const highestId = prevTransactions.reduce(
        (maxId, item) => Math.max(maxId, Number(item.id) || 0),
        0
      )
      const nextId = Math.max(Date.now(), highestId + 1)

      return [
        ...prevTransactions,
        {
          id: nextId,
          ...transactionData,
        },
      ]
    })
    showStatus('Transaction added successfully.')
  }

  const handleUpdateTransaction = (updatedTransaction) => {
    setTransactions((prevTransactions) =>
      prevTransactions.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? { ...transaction, ...updatedTransaction, id: transaction.id }
          : transaction
      )
    )
    showStatus('Transaction updated successfully.')
  }

  const handleConfirmDelete = (transactionId) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== transactionId)
    )
    setDeletingTransaction(null)
    showStatus('Transaction deleted successfully.')
  }

  const handleOpenAddCategoryModal = () => {
    setEditingCategory(null)
    setIsCategoryModalOpen(true)
  }

  const handleOpenEditCategoryModal = (category) => {
    setEditingCategory(category)
    setIsCategoryModalOpen(true)
  }

  const handleCloseCategoryModal = () => {
    setIsCategoryModalOpen(false)
    setEditingCategory(null)
  }

  const handleAddCategory = (categoryData) => {
    setCategories((prevCategories) => [
      ...prevCategories,
      {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ...categoryData,
        isDefault: false,
      },
    ])
    showStatus('Category added successfully.')
  }

  const handleUpdateCategory = (updatedCategory) => {
    const existingCategory = categories.find((item) => item.id === updatedCategory.id)
    if (!existingCategory || existingCategory.isDefault) {
      return
    }

    const previousName = existingCategory.name
    const nextName = updatedCategory.name

    setCategories((prevCategories) =>
      prevCategories.map((category) =>
        category.id === updatedCategory.id
          ? {
              ...category,
              name: nextName,
              icon: updatedCategory.icon,
            }
          : category
      )
    )

    if (previousName !== nextName) {
      setTransactions((prevTransactions) =>
        prevTransactions.map((transaction) =>
          transaction.type === existingCategory.type &&
          transaction.category === previousName
            ? { ...transaction, category: nextName }
            : transaction
        )
      )
    }

    showStatus('Category updated successfully.')
  }

  const handleRequestDeleteCategory = (category) => {
    if (category.isDefault) {
      showStatus(
        `"${category.name}" is a built-in category and cannot be deleted.`,
        'warning'
      )
      return
    }

    setDeletingCategory(category)
  }

  const handleConfirmDeleteCategory = (categoryId, replacementCategoryName) => {
    const targetCategory = categories.find((item) => item.id === categoryId)
    if (!targetCategory || targetCategory.isDefault) {
      setDeletingCategory(null)
      return
    }

    if (replacementCategoryName) {
      setTransactions((prevTransactions) =>
        prevTransactions.map((transaction) =>
          transaction.type === targetCategory.type &&
          transaction.category === targetCategory.name
            ? { ...transaction, category: replacementCategoryName }
            : transaction
        )
      )
    }

    setCategories((prevCategories) =>
      prevCategories.filter((category) => category.id !== categoryId)
    )
    setDeletingCategory(null)
    showStatus(
      replacementCategoryName
        ? 'Category deleted and transactions reassigned.'
        : 'Category deleted successfully.'
    )
  }

  const renderSection = () => {
    if (activeSection === 'Transactions') {
      return (
        <Transactions
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          transactions={transactions}
          categories={categories}
          onOpenAddModal={handleOpenAddModal}
          onEditTransaction={handleOpenEditModal}
          onDeleteTransaction={setDeletingTransaction}
        />
      )
    }

    if (activeSection === 'Categories') {
      return (
        <Categories
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          categories={categories}
          transactions={transactions}
          onOpenAddCategoryModal={handleOpenAddCategoryModal}
          onEditCategory={handleOpenEditCategoryModal}
          onDeleteCategory={handleRequestDeleteCategory}
        />
      )
    }

    if (activeSection === 'Reports') {
      return (
        <Reports
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          transactions={transactions}
        />
      )
    }

    if (activeSection === 'Settings') {
      return (
        <PlaceholderSection
          title="Settings"
          subtitle="Manage your application preferences."
          description="Account and preference settings will be available in an upcoming update."
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
        />
      )
    }

    return (
      <Dashboard
        darkMode={darkMode}
        onToggleTheme={handleToggleTheme}
        transactions={transactions}
        onOpenAddModal={handleOpenAddModal}
        onEditTransaction={handleOpenEditModal}
        onDeleteTransaction={setDeletingTransaction}
        onViewAllTransactions={() => setActiveSection('Transactions')}
      />
    )
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="theme-transition min-h-screen flex flex-col lg:flex-row bg-[#F7F8FA] dark:bg-[#0F141B] text-[#202938] dark:text-[#F3F4F6] overflow-x-hidden">
        <Sidebar
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          activeSection={activeSection}
          onSelectSection={setActiveSection}
        />
        {renderSection()}
      </div>

      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 sm:top-5"
        >
          <div
            className={`theme-transition flex items-center justify-between gap-3 rounded-lg border bg-[#FFFFFF] dark:bg-[#171E28] px-4 py-3 shadow-sm ${
              statusMessage.variant === 'warning'
                ? 'border-amber-500/40'
                : 'border-[#26966F]/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {statusMessage.variant === 'warning' ? (
                <svg className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0 3.75h.008v.008H12v-.008z" />
                </svg>
              ) : (
                <svg className="h-4 w-4 shrink-0 text-[#26966F] dark:text-[#34D399]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
              <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                {statusMessage.text}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage(null)}
              aria-label="Dismiss notification"
              className="cursor-pointer rounded p-1 text-[#7B8493] dark:text-[#9CA3AF] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937] hover:text-[#202938] dark:hover:text-[#F3F4F6]"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {isModalOpen && (
        <AddTransactionModal
          key={editingTransaction ? `edit-${editingTransaction.id}` : 'add'}
          editingTransaction={editingTransaction}
          categories={categories}
          onClose={handleCloseModal}
          onAddTransaction={handleAddTransaction}
          onUpdateTransaction={handleUpdateTransaction}
        />
      )}

      {deletingTransaction && (
        <DeleteConfirmModal
          transaction={deletingTransaction}
          onCancel={() => setDeletingTransaction(null)}
          onConfirm={handleConfirmDelete}
        />
      )}

      {isCategoryModalOpen && (
        <CategoryModal
          key={editingCategory ? `edit-cat-${editingCategory.id}` : 'add-cat'}
          categories={categories}
          editingCategory={editingCategory}
          onClose={handleCloseCategoryModal}
          onAddCategory={handleAddCategory}
          onUpdateCategory={handleUpdateCategory}
        />
      )}

      {deletingCategory && (
        <DeleteCategoryModal
          category={deletingCategory}
          categories={categories}
          affectedTransactionsCount={
            transactions.filter(
              (transaction) =>
                transaction.type === deletingCategory.type &&
                transaction.category === deletingCategory.name
            ).length
          }
          onCancel={() => setDeletingCategory(null)}
          onConfirm={handleConfirmDeleteCategory}
        />
      )}
    </div>
  )
}

export default App
