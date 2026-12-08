import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  // Each transaction object uses: { id, title, amount, type, category, date }
  // Initialized as an empty array for Day 2; Day 3 will add transactions via a form.
  const [transactions] = useState([])

  const handleToggleTheme = () => {
    setDarkMode(!darkMode)
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="theme-transition min-h-screen flex flex-col md:flex-row bg-[#F7F8FA] dark:bg-[#0F141B] text-[#202938] dark:text-[#F3F4F6]">
        <Sidebar darkMode={darkMode} onToggleTheme={handleToggleTheme} />
        <Dashboard
          darkMode={darkMode}
          onToggleTheme={handleToggleTheme}
          transactions={transactions}
        />
      </div>
    </div>
  )
}

export default App
