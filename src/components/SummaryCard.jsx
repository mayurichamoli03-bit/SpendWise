function SummaryCard({ title, amount, description, variant, badge }) {
  let borderAccent = 'border-t-2 border-t-[#202938] dark:border-t-[#6B7280]'
  let amountColor = 'text-[#202938] dark:text-[#F3F4F6]'
  let badgeText = 'Balance'
  let badgeStyle = 'bg-[#F7F8FA] dark:bg-[#1F2937] text-[#7B8493] dark:text-[#9CA3AF]'

  if (variant === 'income') {
    borderAccent = 'border-t-2 border-t-[#26966F]'
    amountColor = 'text-[#26966F] dark:text-[#34D399]'
    badgeText = 'Income'
    badgeStyle = 'bg-[#26966F]/10 text-[#26966F] dark:text-[#34D399]'
  } else if (variant === 'expense') {
    borderAccent = 'border-t-2 border-t-[#D97757]'
    amountColor = 'text-[#202938] dark:text-[#F3F4F6]'
    badgeText = 'Expense'
    badgeStyle = 'bg-[#D97757]/10 text-[#B4533C] dark:text-[#F09A7E]'
  } else if (variant === 'negative') {
    borderAccent = 'border-t-2 border-t-red-500'
    amountColor = 'text-red-600 dark:text-red-400'
    badgeText = 'Deficit'
    badgeStyle = 'bg-red-500/10 text-red-600 dark:text-red-400'
  }

  const displayBadge = badge || badgeText

  return (
    <div
      className={`theme-transition rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 shadow-xs ${borderAccent}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-medium text-[#7B8493] dark:text-[#9CA3AF]">
          {title}
        </h2>
        <span className={`rounded px-2 py-0.5 text-xs font-medium ${badgeStyle}`}>
          {displayBadge}
        </span>
      </div>

      <p className={`mt-3 text-2xl font-semibold tracking-tight ${amountColor}`}>
        {amount}
      </p>

      <p className="mt-1.5 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
        {description}
      </p>
    </div>
  )
}

export default SummaryCard
