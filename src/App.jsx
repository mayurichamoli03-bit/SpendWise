import { useEffect, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import PlaceholderSection from './components/PlaceholderSection'
import AddTransactionModal from './components/AddTransactionModal'
import DeleteConfirmModal from './components/DeleteConfirmModal'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState('Dashboard')
  const [transactions, setTransactions] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [deletingTransaction, setDeletingTransaction] = useState(null)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!statusMessage) {
      return undefined
    }

    const timerId = setTimeout(() => {
      setStatusMessage('')
    }, 3000)

    return () => clearTimeout(timerId)
  }, [statusMessage])

  const handleToggleTheme = () => {
    setDarkMode(!darkMode)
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
    setStatusMessage('Transaction added successfully.')
  }

  const handleUpdateTransaction = (updatedTransaction) => {
    setTransactions((prevTransactions) =>
      prevTransactions.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? { ...transaction, ...updatedTransaction, id: transaction.id }
          : transaction
      )
    )
    setStatusMessage('Transaction updated successfully.')
  }

  const handleConfirmDelete = (transactionId) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== transactionId)
    )
    setDeletingTransaction(null)
    setStatusMessage('Transaction deleted successfully.')
  }

  const renderSection = () => {
    if (activeSection === 'Transactions') {
      return (
        <Transactions
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          transactions={transactions}
          onOpenAddModal={handleOpenAddModal}
          onEditTransaction={handleOpenEditModal}
          onDeleteTransaction={setDeletingTransaction}
        />
      )
    }

    if (activeSection === 'Categories') {
      return (
        <PlaceholderSection
          title="Categories"
          subtitle="Organize your income and expense categories."
          description="Category management will be available in an upcoming update. Your transactions currently use built-in categories."
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
        />
      )
    }

    if (activeSection === 'Reports') {
      return (
        <PlaceholderSection
          title="Reports"
          subtitle="Review monthly financial summaries and trends."
          description="Detailed spending reports and summaries will appear here in a future update."
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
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
      />
    )
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="theme-transition min-h-screen flex flex-col md:flex-row bg-[#F7F8FA] dark:bg-[#0F141B] text-[#202938] dark:text-[#F3F4F6]">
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
          <div className="theme-transition flex items-center justify-between gap-3 rounded-lg border border-[#26966F]/40 bg-[#FFFFFF] dark:bg-[#171E28] px-4 py-3 shadow-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#26966F]/15 text-[#26966F] dark:text-[#34D399]">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                {statusMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStatusMessage('')}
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
    </div>
  )
}

export default App
