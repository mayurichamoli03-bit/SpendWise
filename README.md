# SpendWise – Personal Finance & Expense Tracker

SpendWise is a frontend personal finance tracker built with React, Vite, and Tailwind CSS. It helps track income and expenses, organize transactions by category, view monthly reports, and save data automatically in the browser using LocalStorage.

## Features

- **Dashboard:** View available balance, current-month income and expenses, a monthly income vs. expenses bar chart, and the 5 most recent transactions.
- **Transactions:** Add, edit, and delete income or expense entries with form validation. Filter history by type, category, and date range without modifying saved data.
- **Categories:** Includes built-in income and expense categories. Create, edit, and delete custom categories with icon options and duplicate-name checks. Reassign affected transactions when deleting a category that is in use.
- **Reports:** Switch between reporting periods (This Month, Last Month, Last 3 Months, This Year, All Time) to view summary totals, savings rate, monthly chart, category breakdowns, and calculated insights.
- **Settings & Theme:** Toggle between light and dark mode (saved in LocalStorage) and view currency format (`INR ₹`) and storage details.
- **Responsive Layout:** Adapts cleanly to desktop, tablet, and mobile screens with a collapsible navigation menu on smaller viewports.

## Tech Stack

- React.js
- JavaScript (JSX)
- Vite
- Tailwind CSS
- Recharts
- Browser LocalStorage

## Project Structure

```text
spendwise/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AddTransactionButton.jsx
│   │   ├── AddTransactionModal.jsx
│   │   ├── Categories.jsx
│   │   ├── CategoryIcon.jsx
│   │   ├── CategoryModal.jsx
│   │   ├── Dashboard.jsx
│   │   ├── DeleteCategoryModal.jsx
│   │   ├── DeleteConfirmModal.jsx
│   │   ├── MonthlyChart.jsx
│   │   ├── PageHeader.jsx
│   │   ├── PlaceholderSection.jsx
│   │   ├── Reports.jsx
│   │   ├── Sidebar.jsx
│   │   ├── SummaryCard.jsx
│   │   ├── TransactionList.jsx
│   │   └── Transactions.jsx
│   ├── utils/
│   │   ├── categories.js
│   │   ├── finance.js
│   │   └── storage.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Run lint checks:
   ```bash
   npm run lint
   ```

## Note

This is a frontend-only project. All transactions, custom categories, and theme preferences are stored locally in your browser via LocalStorage, with no backend or database required.
