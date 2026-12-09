import PageHeader from './PageHeader'

function PlaceholderSection({ title, subtitle, description, darkMode, onToggleTheme }) {
  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          title={title}
          subtitle={subtitle}
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
        />

        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-6 shadow-xs">
          <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
            {title}
          </h2>
          <p className="mt-2 text-sm text-[#7B8493] dark:text-[#9CA3AF]">
            {description}
          </p>
        </section>
      </div>
    </main>
  )
}

export default PlaceholderSection
