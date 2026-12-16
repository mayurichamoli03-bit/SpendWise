import { useEffect, useState } from 'react'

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

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  const renderNavButtons = (includeIcons) =>
    navItems.map((item) => {
      const isActive = activeSection === item
      return (
        <button
          key={item}
          type="button"
          onClick={() => handleNavClick(item)}
          aria-current={isActive ? 'page' : undefined}
          className={`flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors ${
            isActive
              ? 'bg-[#26966F]/10 font-semibold text-[#26966F] dark:text-[#34D399]'
              : 'text-[#7B8493] dark:text-[#9CA3AF] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937] hover:text-[#202938] dark:hover:text-[#F3F4F6]'
          }`}
        >
          {includeIcons && item === 'Dashboard' && (
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
            </svg>
          )}
          {includeIcons && item === 'Transactions' && (
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          )}
          {includeIcons && item === 'Categories' && (
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          )}
          {includeIcons && item === 'Reports' && (
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-6m4 6V7m4 10v-3M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          )}
          {includeIcons && item === 'Settings' && (
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33h.01a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82v.01a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
          )}
          <span>{item}</span>
        </button>
      )
    })

  return (
    <>
      <header className="theme-transition sticky top-0 z-30 lg:hidden bg-[#FFFFFF] dark:bg-[#171E28] border-b border-[#E8EBEF] dark:border-[#26303F] px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#26966F] text-sm font-bold text-white">
              ₹
            </span>
            <span className="truncate text-lg font-semibold tracking-tight text-[#202938] dark:text-[#F3F4F6]">
              SpendWise
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="cursor-pointer rounded-md border border-[#E8EBEF] dark:border-[#26303F] px-2.5 py-2 text-xs font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
            >
              {darkMode ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="cursor-pointer rounded-md border border-[#E8EBEF] dark:border-[#26303F] p-2 text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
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
          <nav className="mt-3 flex max-h-[calc(100vh-4.5rem)] flex-col gap-1 overflow-y-auto border-t border-[#E8EBEF] dark:border-[#26303F] pt-3">
            {renderNavButtons(false)}
          </nav>
        )}
      </header>

      {menuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-20 bg-black/30 lg:hidden"
        />
      )}

      <aside className="theme-transition hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-56 lg:shrink-0 lg:flex-col xl:w-64 bg-[#FFFFFF] dark:bg-[#171E28] border-r border-[#E8EBEF] dark:border-[#26303F]">
        <div className="flex items-center gap-2.5 border-b border-[#E8EBEF] dark:border-[#26303F] px-5 py-5 xl:px-6">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#26966F] text-sm font-bold text-white">
            ₹
          </span>
          <span className="text-lg font-semibold tracking-tight text-[#202938] dark:text-[#F3F4F6]">
            SpendWise
          </span>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-5 xl:px-4">
          {renderNavButtons(true)}
        </nav>

        <div className="border-t border-[#E8EBEF] dark:border-[#26303F] px-5 py-4 xl:px-6">
          <p className="text-xs text-[#7B8493] dark:text-[#9CA3AF]">
            Personal Finance Tracker
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
