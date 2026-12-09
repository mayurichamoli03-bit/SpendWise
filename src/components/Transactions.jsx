import PageHeader from './PageHeader'
import TransactionList from './TransactionList'

function Transactions({ darkMode, onToggleTheme, transactions = [] }) {
  return (
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <PageHeader
          title="Transactions"
          subtitle="View your complete transaction history."
          darkMode={darkMode}
          onToggleTheme={onToggleTheme}
        />

        <section className="theme-transition mt-6 rounded-lg border border-[#E8EBEF] dark:border-[#26303F] bg-[#FFFFFF] dark:bg-[#171E28] p-5 sm:p-6 shadow-xs">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-[#202938] dark:text-[#F3F4F6]">
              Transaction History
            </h2>
            <span className="text-xs font-medium text-[#7B8493] dark:text-[#9CA3AF]">
              {transactions.length} {transactions.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          <TransactionList
            transactions={transactions}
            emptyMessage="Add a transaction from the Dashboard to see your transaction history here."
          />
        </section>
      </div>
    </main>
  )
}

export default Transactions
