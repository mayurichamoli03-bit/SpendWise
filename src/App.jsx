import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import PlaceholderSection from './components/PlaceholderSection'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState('Dashboard')
  const [transactions, setTransactions] = useState([])

  const handleToggleTheme = () => {
    setDarkMode(!darkMode)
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
  }

  const renderSection = () => {
    if (activeSection === 'Transactions') {
      return (
        <Transactions
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          transactions={transactions}
          onAddTransaction={handleAddTransaction}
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
        onAddTransaction={handleAddTransaction}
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
    </div>
  )
}

export default App
