import PageHeader from './PageHeader'

function PlaceholderSection({ title, subtitle, description, darkMode, onToggleTheme }) {
  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader
          title={title}
          subtitle={subtitle}
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
        />

        <section className="theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6">
          <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
            Application Preferences
          </h2>
          <p className="mt-1 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
            {description}
          </p>

          <div className="mt-5 divide-y divide-[#E8EBEF] dark:divide-[#26303F] rounded-md border border-[#E8EBEF] dark:border-[#26303F]">
            <div className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                  Appearance
                </p>
                <p className="text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                  Switch between light and dark theme.
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                className="theme-transition inline-flex w-fit cursor-pointer items-center gap-2 rounded-md border border-[#E8EBEF] dark:border-[#26303F] bg-[#F7F8FA] dark:bg-[#111720] px-3 py-1.5 text-xs font-medium text-[#202938] dark:text-[#F3F4F6] hover:bg-[#E8EBEF]/60 dark:hover:bg-[#1F2937]"
              >
                {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              </button>
            </div>

            <div className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                  Currency Format
                </p>
                <p className="text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                  Used across dashboard, transactions, and reports.
                </p>
              </div>
              <span className="shrink-0 text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                INR (₹)
              </span>
            </div>

            <div className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                  Data Storage
                </p>
                <p className="text-xs text-[#7B8493] dark:text-[#9CA3AF]">
                  Transactions and categories are saved automatically in this browser.
                </p>
              </div>
              <span className="shrink-0 text-sm font-medium text-[#202938] dark:text-[#F3F4F6]">
                Local Storage
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default PlaceholderSection
