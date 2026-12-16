import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency } from '../utils/finance'

function formatAxisCurrency(value) {
  const numericValue = Number(value) || 0
  if (Math.abs(numericValue) >= 100000) {
    return `₹${Number((numericValue / 100000).toFixed(1))}L`
  }
  if (Math.abs(numericValue) >= 1000) {
    return `₹${Number((numericValue / 1000).toFixed(1))}k`
  }
  return `₹${numericValue}`
}

function ChartTooltip({ active, payload, label, darkMode }) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  return (
    <div
      className={`rounded-md border px-3 py-2 text-xs shadow-sm ${
        darkMode
          ? 'border-[#26303F] bg-[#171E28] text-[#F3F4F6]'
          : 'border-[#E8EBEF] bg-[#FFFFFF] text-[#202938]'
      }`}
    >
      <p className="font-semibold">{label}</p>
      <div className="mt-1.5 space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-[#7B8493] dark:text-[#9CA3AF]">
              <span
                className="inline-block h-2 w-2 rounded-xs"
                style={{ backgroundColor: entry.color }}
              />
              {entry.name}
            </span>
            <span className="font-medium tabular-nums">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MonthlyChart({ data = [], darkMode, heightClass = 'h-64' }) {
  const incomeBarColor = darkMode ? '#34D399' : '#26966F'
  const expenseBarColor = darkMode ? '#F87171' : '#DC2626'
  const axisTickColor = darkMode ? '#9CA3AF' : '#7B8493'
  const gridStrokeColor = darkMode ? '#26303F' : '#E8EBEF'
  const rotateLabels = data.length > 4

  return (
    <div className={`w-full min-w-0 overflow-hidden ${heightClass}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 8, right: 8, left: 0, bottom: rotateLabels ? 12 : 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke={gridStrokeColor}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: axisTickColor, fontSize: 11 }}
            axisLine={{ stroke: gridStrokeColor }}
            tickLine={false}
            interval="preserveStartEnd"
            angle={rotateLabels ? -25 : 0}
            textAnchor={rotateLabels ? 'end' : 'middle'}
            height={rotateLabels ? 50 : 30}
          />
          <YAxis
            tickFormatter={formatAxisCurrency}
            tick={{ fill: axisTickColor, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={52}
          />
          <Tooltip
            cursor={{
              fill: darkMode ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
            }}
            content={<ChartTooltip darkMode={darkMode} />}
          />
          <Bar
            dataKey="income"
            name="Income"
            fill={incomeBarColor}
            radius={[4, 4, 0, 0]}
            maxBarSize={44}
            isAnimationActive={false}
          />
          <Bar
            dataKey="expenses"
            name="Expenses"
            fill={expenseBarColor}
            radius={[4, 4, 0, 0]}
            maxBarSize={44}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default MonthlyChart
