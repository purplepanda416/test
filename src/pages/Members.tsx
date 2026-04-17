import { useState } from 'react'
import { Search, User, AlertCircle } from 'lucide-react'
import clsx from 'clsx'
import { membersData } from '../data/mockData'
import type { Member } from '../types'

const riskConfig = {
  low: { classes: 'bg-success-50 text-success-600', label: 'Low Risk' },
  medium: { classes: 'bg-warning-50 text-warning-600', label: 'Medium Risk' },
  high: { classes: 'bg-danger-50 text-danger-600', label: 'High Risk' },
}

function MemberCard({ member, onClick, selected }: { member: Member; onClick: () => void; selected: boolean }) {
  const risk = riskConfig[member.riskLevel]
  return (
    <div
      onClick={onClick}
      className={clsx(
        'card p-4 cursor-pointer transition-all',
        selected ? 'ring-2 ring-primary-500 ring-offset-1' : 'hover:shadow-md',
      )}
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
          <User size={16} className="text-gray-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-gray-800 truncate">{member.name}</p>
            <span className={clsx('badge text-[10px] whitespace-nowrap', risk.classes)}>{risk.label}</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5">{member.id} · {member.plan}</p>
          <div className="flex items-center gap-3 mt-2">
            <div>
              <p className="text-[10px] text-gray-400">YTD Spend</p>
              <p className="text-xs font-semibold text-gray-700">${member.ytdSpend.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400">Claims</p>
              <p className="text-xs font-semibold text-gray-700">{member.totalClaims}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400">Since</p>
              <p className="text-xs font-semibold text-gray-700">{member.enrolledSince.slice(0, 4)}</p>
            </div>
          </div>
          {member.conditions.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {member.conditions.map((c) => (
                <span key={c} className="badge bg-gray-100 text-gray-500 text-[10px]">{c}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Members() {
  const [search, setSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const filtered = membersData.filter((m) => {
    const matchSearch =
      !search ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.id.toLowerCase().includes(search.toLowerCase()) ||
      m.conditions.some((c) => c.toLowerCase().includes(search.toLowerCase()))
    const matchRisk = riskFilter === 'all' || m.riskLevel === riskFilter
    return matchSearch && matchRisk
  })

  const selected = membersData.find((m) => m.id === selectedId)

  const highRiskCount = membersData.filter((m) => m.riskLevel === 'high').length
  const medRiskCount = membersData.filter((m) => m.riskLevel === 'medium').length
  const avgSpend = Math.round(membersData.reduce((a, m) => a + m.ytdSpend, 0) / membersData.length)

  return (
    <div className="space-y-4">
      {/* Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Members', value: membersData.length.toLocaleString(), sub: 'enrolled' },
          { label: 'High Risk', value: highRiskCount, sub: 'need attention', color: 'text-danger-600' },
          { label: 'Medium Risk', value: medRiskCount, sub: 'monitor closely', color: 'text-warning-600' },
          { label: 'Avg YTD Spend', value: `$${avgSpend.toLocaleString()}`, sub: 'per member' },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <p className="text-xs text-gray-400 font-medium">{s.label}</p>
            <p className={clsx('text-2xl font-bold mt-1', s.color ?? 'text-gray-900')}>{s.value}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, ID, or condition..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <div className="flex gap-1.5">
          {(['all', 'high', 'medium', 'low'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRiskFilter(r)}
              className={clsx(
                'px-3 py-1.5 text-xs font-medium rounded-full transition-colors',
                riskFilter === r
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              )}
            >
              {r === 'all' ? 'All Risk' : riskConfig[r].label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        {/* Member Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
          {filtered.map((m) => (
            <MemberCard
              key={m.id}
              member={m}
              selected={selectedId === m.id}
              onClick={() => setSelectedId(selectedId === m.id ? null : m.id)}
            />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-2 py-12 text-center text-gray-400 text-sm">No members match your filters.</div>
          )}
        </div>

        {/* Detail Panel */}
        {selected && (
          <div className="card w-72 flex-shrink-0 p-5 space-y-4 h-fit">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-primary-100 flex items-center justify-center">
                <User size={20} className="text-primary-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">{selected.name}</p>
                <p className="text-[11px] text-gray-400">{selected.id}</p>
              </div>
            </div>

            <div className="space-y-2">
              {[
                { label: 'Email', value: selected.email },
                { label: 'Plan', value: selected.plan },
                { label: 'Enrolled Since', value: selected.enrolledSince },
                { label: 'Total Claims', value: selected.totalClaims.toString() },
                { label: 'YTD Spend', value: `$${selected.ytdSpend.toLocaleString()}` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center">
                  <span className="text-xs text-gray-400">{label}</span>
                  <span className="text-xs font-medium text-gray-700">{value}</span>
                </div>
              ))}
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">Risk Level</span>
                <span className={clsx('badge text-[10px]', riskConfig[selected.riskLevel].classes)}>
                  {riskConfig[selected.riskLevel].label}
                </span>
              </div>
            </div>

            {selected.conditions.length > 0 && (
              <div>
                <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold mb-1.5">Chronic Conditions</p>
                <div className="space-y-1">
                  {selected.conditions.map((c) => (
                    <div key={c} className="flex items-center gap-1.5">
                      <AlertCircle size={11} className="text-warning-500" />
                      <span className="text-xs text-gray-700">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button className="btn-primary flex-1 justify-center text-xs py-2">View Claims</button>
              <button className="btn-secondary flex-1 justify-center text-xs py-2">Contact</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
