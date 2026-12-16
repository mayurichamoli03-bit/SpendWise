function SummaryCard({ title, amount, description, variant }) {
  let borderAccent = 'border-t-2 border-t-[#202938] dark:border-t-[#6B7280]'
  let amountColor = 'text-[#202938] dark:text-[#F3F4F6]'

  if (variant === 'income') {
    borderAccent = 'border-t-2 border-t-[#26966F]'
    amountColor = 'text-[#26966F] dark:text-[#34D399]'
  } else if (variant === 'expense' || variant === 'negative') {
    borderAccent = 'border-t-2 border-t-red-500'
    amountColor = 'text-red-600 dark:text-red-400'
  }

  return (
    <div
      className={`theme-transition flex h-full flex-col justify-between rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 ${borderAccent}`}
    >
      <div>
        <h2 className="text-sm font-medium text-[#7B8493] dark:text-[#9CA3AF]">
          {title}
        </h2>
        <p className={`mt-2.5 break-words text-xl sm:text-2xl font-semibold tracking-tight tabular-nums ${amountColor}`}>
          {amount}
        </p>
      </div>

      <p className="mt-2 text-xs text-[#7B8493] dark:text-[#9CA3AF]">
        {description}
      </p>
    </div>
  )
}

export default SummaryCard
