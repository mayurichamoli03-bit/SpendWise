import { useState } from 'react'

function Sidebar({ darkMode, onToggleTheme, activeSection, onSelectSection }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    'Dashboard',
    'Transactions',
    'Categories',
    'Reports',
    'Settings',
  ]

  const handleNavClick = (section) => {
    onSelectSection(section)
    setMenuOpen(false)
  }

  return (
    <>
      <header className="theme-transition md:hidden bg-[#FFFFFF] dark:bg-[#171E28] border-b border-[#E8EBEF] dark:border-[#26303F] px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#26966F] text-sm font-bold text-white">
              ₹
            </span>
            <span className="text-lg font-semibold tracking-tight text-[#202938] dark:text-[#F3F4F6]">
              SpendWise
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="cursor-pointer rounded-md border border-[#E8EBEF] dark:border-[#26303F] px-2.5 py-1.5 text-xs font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
            >
              {darkMode ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              className="cursor-pointer rounded-md border border-[#E8EBEF] dark:border-[#26303F] p-1.5 text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mt-3 flex flex-col gap-1 border-t border-[#E8EBEF] dark:border-[#26303F] pt-3">
            {navItems.map((item) => {
              const isActive = activeSection === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full cursor-pointer rounded-md px-3 py-2 text-left text-sm ${
                    isActive
                      ? 'bg-[#26966F]/10 font-semibold text-[#26966F]'
                      : 'text-[#7B8493] dark:text-[#9CA3AF] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937] hover:text-[#202938] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </nav>
        )}
      </header>

      <aside className="theme-transition hidden md:flex md:w-64 md:shrink-0 md:flex-col bg-[#FFFFFF] dark:bg-[#171E28] border-r border-[#E8EBEF] dark:border-[#26303F]">
        <div className="flex items-center gap-2.5 border-b border-[#E8EBEF] dark:border-[#26303F] px-6 py-5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#26966F] text-sm font-bold text-white">
            ₹
          </span>
          <span className="text-lg font-semibold tracking-tight text-[#202938] dark:text-[#F3F4F6]">
            SpendWise
          </span>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-4 py-5">
          {navItems.map((item) => {
            const isActive = activeSection === item
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleNavClick(item)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
                  isActive
                    ? 'bg-[#26966F]/10 font-semibold text-[#26966F]'
                    : 'text-[#7B8493] dark:text-[#9CA3AF] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937] hover:text-[#202938] dark:hover:text-[#F3F4F6]'
                }`}
              >
                {item === 'Dashboard' && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                  </svg>
                )}
                {item === 'Transactions' && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                  </svg>
                )}
                {item === 'Categories' && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
                  </svg>
                )}
                {item === 'Reports' && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-6m4 6V7m4 10v-3M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                )}
                {item === 'Settings' && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.01a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v.01a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
                  </svg>
                )}
                <span>{item}</span>
              </button>
            )
          })}
        </nav>

        <div className="border-t border-[#E8EBEF] dark:border-[#26303F] px-6 py-4">
          <p className="text-xs text-[#7B8493] dark:text-[#9CA3AF]">
            Personal Finance Tracker
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
