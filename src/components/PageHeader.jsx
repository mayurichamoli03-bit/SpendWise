function PageHeader({ title, subtitle, darkMode, onToggleTheme, action }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#202938] dark:text-[#F3F4F6]">
          {title}
        </h1>
        <p className="mt-1 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
          {subtitle}
        </p>
      </div>

      <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 sm:justify-end">
        {action}

        <button
          type="button"
          onClick={onToggleTheme}
          className="theme-transition hidden md:inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-3 py-2 text-xs font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#F7F8FA] dark:hover:bg-[#1F2937]"
        >
          {darkMode ? (
            <>
              <svg className="h-4 w-4 text-[#FBBF24]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M7.05 16.95l-1.414 1.414m12.728 0l-1.414-1.414M7.05 7.05L5.636 5.636M12 8a4 4 0 100 8 4 4 0 000-8z" />
              </svg>
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <svg className="h-4 w-4 text-[#7B8493]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
              <span>Dark Mode</span>
            </>
          )}
        </button>

        <div className="theme-transition flex shrink-0 items-center gap-3 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] px-3.5 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#26966F]/15 text-sm font-semibold text-[#26966F]">
            M
          </div>
          <div>
            <p className="text-sm font-medium leading-tight text-[#202938] dark:text-[#F3F4F6]">
              Mayuri
            </p>
            <p className="text-xs text-[#7B8493] dark:text-[#9CA3AF]">
              Personal Account
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default PageHeader
