import {
  DollarSign,
  FileText,
  AlertTriangle,
  TrendingDown,
  Activity,
  ArrowRight,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import KPICard from '../components/KPICard'
import { kpiData, monthlySpendData, categorySpendData, claimsData, savingsOpportunities } from '../data/mockData'
import { Link } from 'react-router-dom'
import clsx from 'clsx'

const formatCurrency = (v: number) =>
  v >= 1_000_000
    ? `$${(v / 1_000_000).toFixed(1)}M`
    : v >= 1000
    ? `$${(v / 1000).toFixed(0)}K`
    : `$${v}`

const priorityColors: Record<string, string> = {
  high: 'bg-danger-50 text-danger-600 border-danger-200',
  medium: 'bg-warning-50 text-warning-600 border-warning-200',
  low: 'bg-gray-50 text-gray-600 border-gray-200',
}

export default function Dashboard() {
  const totalMonthly = monthlySpendData[monthlySpendData.length - 1]
  const totalLastMonth =
    (totalMonthly.medical + totalMonthly.pharmacy + totalMonthly.dental + totalMonthly.vision + totalMonthly.mental_health)

  const recentClaims = claimsData.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Health Score Banner */}
      <div className="card p-6 bg-gradient-to-r from-primary-600 to-primary-800 text-white border-0">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-primary-200 text-sm font-medium">Plan Health Score</p>
            <div className="flex items-end gap-3 mt-1">
              <span className="text-5xl font-bold">{kpiData.healthScore}</span>
              <span className="text-primary-200 text-lg mb-1">/100</span>
            </div>
            <p className="text-primary-100 text-sm mt-2">
              Your plan is performing <strong>above average</strong>. Addressing flagged claims could improve score to 91.
            </p>
          </div>
          <div className="hidden md:flex flex-col items-center">
            <div className="relative w-28 h-28">
              <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="10" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="white"
                  strokeWidth="10"
                  strokeDasharray={`${(kpiData.healthScore / 100) * 264} 264`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Activity className="w-8 h-8 text-white opacity-80" />
              </div>
            </div>
            <p className="text-primary-200 text-xs mt-1 text-center">
              {kpiData.membersEnrolled.toLocaleString()} members enrolled
            </p>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          title="YTD Total Spend"
          value={formatCurrency(kpiData.totalSpend)}
          trend={kpiData.totalSpendTrend}
          icon={<DollarSign className="w-5 h-5 text-primary-600" />}
          iconBg="bg-primary-50"
          invertTrend
        />
        <KPICard
          title="Active Claims"
          value={kpiData.activeClaims.toLocaleString()}
          trend={kpiData.activeClaimsTrend}
          icon={<FileText className="w-5 h-5 text-blue-600" />}
          iconBg="bg-blue-50"
        />
        <KPICard
          title="Flagged Claims"
          value={kpiData.flaggedClaims.toString()}
          trend={kpiData.flaggedClaimsTrend}
          icon={<AlertTriangle className="w-5 h-5 text-warning-600" />}
          iconBg="bg-warning-50"
          invertTrend
        />
        <KPICard
          title="Potential Savings"
          value={formatCurrency(kpiData.potentialSavings)}
          trend={kpiData.potentialSavingsTrend}
          icon={<TrendingDown className="w-5 h-5 text-success-600" />}
          iconBg="bg-success-50"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Spend Trend */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-800">Spend Trend (12 months)</h3>
              <p className="text-xs text-gray-400 mt-0.5">Medical + Pharmacy combined</p>
            </div>
            <span className="text-xs text-gray-500">
              This month: <strong className="text-gray-800">{formatCurrency(totalLastMonth)}</strong>
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlySpendData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="medGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="rxGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tickFormatter={(v) => `$${v / 1000}K`}
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={50}
              />
              <Tooltip
                formatter={(v: number, name: string) => [formatCurrency(v), name.charAt(0).toUpperCase() + name.slice(1)]}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <Area type="monotone" dataKey="medical" stroke="#6366f1" fill="url(#medGrad)" strokeWidth={2} name="Medical" />
              <Area type="monotone" dataKey="pharmacy" stroke="#22c55e" fill="url(#rxGrad)" strokeWidth={2} name="Pharmacy" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Spend by Category</h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={categorySpendData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {categorySpendData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(v: number) => [formatCurrency(v)]}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {categorySpendData.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-xs text-gray-600">{c.name}</span>
                </div>
                <span className="text-xs font-medium text-gray-800">{formatCurrency(c.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Claims */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-800">Recent Claims</h3>
            <Link to="/claims" className="text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-2">
            {recentClaims.map((claim) => (
              <div key={claim.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-xs font-medium text-gray-800">{claim.memberName}</p>
                  <p className="text-[11px] text-gray-400">{claim.description} · {claim.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-gray-800">${claim.paidAmount.toLocaleString()}</p>
                  <span
                    className={clsx('badge text-[10px]', {
                      'bg-success-50 text-success-600': claim.status === 'approved',
                      'bg-warning-50 text-warning-600': claim.status === 'pending',
                      'bg-danger-50 text-danger-600': claim.status === 'denied',
                      'bg-orange-50 text-orange-600': claim.status === 'flagged',
                    })}
                  >
                    {claim.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Savings Opportunities */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-800">Top Savings Opportunities</h3>
            <span className="text-xs text-gray-400">
              Total: <strong className="text-success-600">{formatCurrency(savingsOpportunities.reduce((a, s) => a + s.potentialSavings, 0))}</strong>
            </span>
          </div>
          <div className="space-y-2">
            {savingsOpportunities.slice(0, 4).map((opp) => (
              <div key={opp.id} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
                <span className={clsx('badge text-[10px] mt-0.5 border', priorityColors[opp.priority])}>
                  {opp.priority}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800 truncate">{opp.title}</p>
                  <p className="text-[11px] text-gray-400">{opp.category}</p>
                </div>
                <p className="text-xs font-semibold text-success-600 whitespace-nowrap">
                  {formatCurrency(opp.potentialSavings)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
