function AddTransactionButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex w-full sm:w-auto shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#26966F] px-3.5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F7D5C]"
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4v16m8-8H4"
        />
      </svg>
      <span>Add Transaction</span>
    </button>
  )
}

export default AddTransactionButton
