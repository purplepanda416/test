import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

interface KPICardProps {
  title: string
  value: string
  trend: number
  trendLabel?: string
  icon: React.ReactNode
  iconBg: string
  invertTrend?: boolean
}

export default function KPICard({ title, value, trend, trendLabel = 'vs last month', icon, iconBg, invertTrend = false }: KPICardProps) {
  const isPositive = invertTrend ? trend < 0 : trend > 0
  const isNegative = invertTrend ? trend > 0 : trend < 0

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{title}</p>
          <p className="mt-1.5 text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={clsx('p-2.5 rounded-lg', iconBg)}>
          {icon}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        {isPositive && <TrendingUp className="w-3.5 h-3.5 text-success-500" />}
        {isNegative && <TrendingDown className="w-3.5 h-3.5 text-danger-500" />}
        <span
          className={clsx(
            'text-xs font-semibold',
            isPositive ? 'text-success-600' : isNegative ? 'text-danger-600' : 'text-gray-500',
          )}
        >
          {trend > 0 ? '+' : ''}{trend}%
        </span>
        <span className="text-xs text-gray-400">{trendLabel}</span>
      </div>
    </div>
  )
}
