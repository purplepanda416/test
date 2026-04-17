import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  AreaChart,
  Area,
  Legend,
} from 'recharts'
import { monthlySpendData, savingsOpportunities, claimsData } from '../data/mockData'
import clsx from 'clsx'

const formatCurrency = (v: number) =>
  v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v}`

const costPerMemberData = monthlySpendData.map((m) => ({
  month: m.month,
  pmpm: Math.round((m.medical + m.pharmacy + m.dental + m.vision + m.mental_health) / 2341),
}))

const fraudWasteData = [
  { category: 'Duplicate Billing', amount: 62400, count: 7 },
  { category: 'Out-of-Network', amount: 48700, count: 12 },
  { category: 'Missing Auth', amount: 39680, count: 9 },
  { category: 'Unbundling', amount: 28100, count: 4 },
  { category: 'ER Overuse', amount: 28900, count: 18 },
  { category: 'Generic Gaps', amount: 38200, count: 23 },
]

const radarData = [
  { metric: 'Cost Control', score: 72 },
  { metric: 'Claim Accuracy', score: 85 },
  { metric: 'Network Usage', score: 68 },
  { metric: 'Preventive Care', score: 61 },
  { metric: 'Fraud Detection', score: 91 },
  { metric: 'Member Wellness', score: 74 },
]

const claimsByCategory = [
  { category: 'Medical', approved: 487, pending: 43, denied: 12, flagged: 18 },
  { category: 'Pharmacy', approved: 312, pending: 28, denied: 5, flagged: 14 },
  { category: 'Dental', approved: 198, pending: 17, denied: 8, flagged: 3 },
  { category: 'Vision', approved: 124, pending: 6, denied: 2, flagged: 1 },
  { category: 'Mental Health', approved: 89, pending: 11, denied: 4, flagged: 7 },
]

const typeColors: Record<string, string> = {
  fraud: 'bg-danger-50 text-danger-600 border border-danger-200',
  waste: 'bg-orange-50 text-orange-600 border border-orange-200',
  optimization: 'bg-primary-50 text-primary-600 border border-primary-200',
  generic: 'bg-warning-50 text-warning-600 border border-warning-200',
}

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* PMPM Trend */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-800">Cost Per Member Per Month (PMPM)</h3>
            <p className="text-xs text-gray-400 mt-0.5">12-month trend across all categories</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={costPerMemberData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
                width={45}
              />
              <Tooltip
                formatter={(v: number) => [`$${v}`, 'PMPM']}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
              <Line
                type="monotone"
                dataKey="pmpm"
                stroke="#6366f1"
                strokeWidth={2.5}
                dot={{ fill: '#6366f1', r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Plan Health Radar */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-800">Plan Health Dimensions</h3>
            <p className="text-xs text-gray-400 mt-0.5">Composite scores across key performance areas</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10 }} />
              <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.15}
                strokeWidth={2}
              />
              <Tooltip
                formatter={(v: number) => [`${v}/100`]}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Claims by Category stacked bar */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-800">Claims Volume by Category & Status</h3>
            <p className="text-xs text-gray-400 mt-0.5">YTD breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={claimsByCategory} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="category" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={35} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="approved" name="Approved" stackId="a" fill="#22c55e" radius={[0, 0, 0, 0]} />
              <Bar dataKey="pending" name="Pending" stackId="a" fill="#f59e0b" />
              <Bar dataKey="flagged" name="Flagged" stackId="a" fill="#f97316" />
              <Bar dataKey="denied" name="Denied" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly spend stacked area */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-800">Monthly Spend Breakdown</h3>
            <p className="text-xs text-gray-400 mt-0.5">All categories — 12-month view</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlySpendData}>
              <defs>
                {[
                  ['med', '#6366f1'],
                  ['rx', '#22c55e'],
                  ['den', '#f59e0b'],
                  ['vis', '#06b6d4'],
                  ['mh', '#ec4899'],
                ].map(([id, color]) => (
                  <linearGradient key={id} id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={color} stopOpacity={0.05} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `$${v / 1000}K`} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={48} />
              <Tooltip formatter={(v: number) => [formatCurrency(v)]} contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="medical" name="Medical" stroke="#6366f1" fill="url(#grad-med)" strokeWidth={1.5} />
              <Area type="monotone" dataKey="pharmacy" name="Pharmacy" stroke="#22c55e" fill="url(#grad-rx)" strokeWidth={1.5} />
              <Area type="monotone" dataKey="dental" name="Dental" stroke="#f59e0b" fill="url(#grad-den)" strokeWidth={1.5} />
              <Area type="monotone" dataKey="vision" name="Vision" stroke="#06b6d4" fill="url(#grad-vis)" strokeWidth={1.5} />
              <Area type="monotone" dataKey="mental_health" name="Mental Health" stroke="#ec4899" fill="url(#grad-mh)" strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Fraud & Waste + Savings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Fraud & Waste Bar */}
        <div className="card p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-800">Fraud, Waste & Abuse by Type</h3>
            <p className="text-xs text-gray-400 mt-0.5">Identified potential savings by category</p>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={fraudWasteData} layout="vertical" barSize={14}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" tickFormatter={(v) => `$${v / 1000}K`} tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="category" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} width={90} />
              <Tooltip formatter={(v: number) => [formatCurrency(v), 'Potential Savings']} contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="amount" fill="#6366f1" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Savings Opportunities List */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-800">All Savings Opportunities</h3>
            <span className="text-xs text-success-600 font-semibold">
              Total: {formatCurrency(savingsOpportunities.reduce((a, s) => a + s.potentialSavings, 0))}
            </span>
          </div>
          <div className="space-y-2.5">
            {savingsOpportunities.map((opp) => (
              <div key={opp.id} className="flex items-start gap-3">
                <span className={clsx('badge text-[10px] mt-0.5 whitespace-nowrap', typeColors[opp.type])}>
                  {opp.type}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800">{opp.title}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-1">{opp.description}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-bold text-success-600">{formatCurrency(opp.potentialSavings)}</p>
                  <span
                    className={clsx('text-[10px] font-medium', {
                      'text-danger-500': opp.priority === 'high',
                      'text-warning-500': opp.priority === 'medium',
                      'text-gray-400': opp.priority === 'low',
                    })}
                  >
                    {opp.priority} priority
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
