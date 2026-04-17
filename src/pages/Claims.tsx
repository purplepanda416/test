import { useState } from 'react'
import { Search, Filter, AlertTriangle, CheckCircle, Clock, XCircle, ChevronDown } from 'lucide-react'
import clsx from 'clsx'
import { claimsData } from '../data/mockData'
import type { ClaimStatus, ClaimCategory } from '../types'

const statusConfig: Record<ClaimStatus, { label: string; icon: React.ReactNode; classes: string }> = {
  approved: {
    label: 'Approved',
    icon: <CheckCircle size={12} />,
    classes: 'bg-success-50 text-success-600',
  },
  pending: {
    label: 'Pending',
    icon: <Clock size={12} />,
    classes: 'bg-warning-50 text-warning-600',
  },
  denied: {
    label: 'Denied',
    icon: <XCircle size={12} />,
    classes: 'bg-danger-50 text-danger-600',
  },
  flagged: {
    label: 'Flagged',
    icon: <AlertTriangle size={12} />,
    classes: 'bg-orange-50 text-orange-600',
  },
}

const categoryLabels: Record<ClaimCategory, string> = {
  medical: 'Medical',
  pharmacy: 'Pharmacy',
  dental: 'Dental',
  vision: 'Vision',
  mental_health: 'Mental Health',
}

const riskColor = (score: number) => {
  if (score >= 70) return 'text-danger-600 font-semibold'
  if (score >= 40) return 'text-warning-600 font-semibold'
  return 'text-success-600'
}

export default function Claims() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<ClaimStatus | 'all'>('all')
  const [categoryFilter, setCategoryFilter] = useState<ClaimCategory | 'all'>('all')
  const [selectedClaim, setSelectedClaim] = useState<string | null>(null)

  const filtered = claimsData.filter((c) => {
    const matchSearch =
      !search ||
      c.memberName.toLowerCase().includes(search.toLowerCase()) ||
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.provider.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || c.status === statusFilter
    const matchCategory = categoryFilter === 'all' || c.category === categoryFilter
    return matchSearch && matchStatus && matchCategory
  })

  const selected = claimsData.find((c) => c.id === selectedClaim)

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="card p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by member, ID, or provider..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-400" />
          <span className="text-xs text-gray-500 font-medium">Status:</span>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(['all', 'approved', 'pending', 'flagged', 'denied'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={clsx(
                'px-3 py-1.5 text-xs font-medium rounded-full transition-colors',
                statusFilter === s
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              )}
            >
              {s === 'all' ? 'All' : statusConfig[s].label}
            </button>
          ))}
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ClaimCategory | 'all')}
          className="text-sm border border-gray-200 rounded-lg px-3 py-2 text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
        >
          <option value="all">All Categories</option>
          {(Object.entries(categoryLabels) as [ClaimCategory, string][]).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-4">
        {/* Claims Table */}
        <div className="card flex-1 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-700">
              {filtered.length} claim{filtered.length !== 1 ? 's' : ''}
            </p>
            <button className="btn-secondary text-xs py-1.5">
              Export <ChevronDown size={12} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Claim ID', 'Member', 'Date', 'Provider', 'Category', 'Billed', 'Paid', 'Risk', 'Status'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((claim) => {
                  const status = statusConfig[claim.status]
                  return (
                    <tr
                      key={claim.id}
                      onClick={() => setSelectedClaim(selectedClaim === claim.id ? null : claim.id)}
                      className={clsx(
                        'border-b border-gray-50 cursor-pointer transition-colors',
                        selectedClaim === claim.id
                          ? 'bg-primary-50'
                          : 'hover:bg-gray-50',
                      )}
                    >
                      <td className="px-4 py-3 text-xs font-mono text-gray-500">{claim.id}</td>
                      <td className="px-4 py-3 font-medium text-gray-800 whitespace-nowrap">{claim.memberName}</td>
                      <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{claim.date}</td>
                      <td className="px-4 py-3 text-gray-600 whitespace-nowrap max-w-32 truncate">{claim.provider}</td>
                      <td className="px-4 py-3">
                        <span className="badge bg-gray-100 text-gray-600 text-[10px]">
                          {categoryLabels[claim.category]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700">${claim.billedAmount.toLocaleString()}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">${claim.paidAmount.toLocaleString()}</td>
                      <td className={clsx('px-4 py-3 text-xs', riskColor(claim.riskScore))}>
                        {claim.riskScore}
                      </td>
                      <td className="px-4 py-3">
                        <span className={clsx('badge text-[10px] flex items-center gap-1 w-fit', status.classes)}>
                          {status.icon}
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-12 text-center text-gray-400 text-sm">No claims match your filters.</div>
            )}
          </div>
        </div>

        {/* Detail Panel */}
        {selected && (
          <div className="card w-80 flex-shrink-0 p-5 space-y-4 h-fit">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-800">Claim Detail</h3>
              <button onClick={() => setSelectedClaim(null)} className="text-gray-400 hover:text-gray-600">
                <XCircle size={16} />
              </button>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Claim ID</p>
              <p className="text-xs font-mono text-gray-700 mt-0.5">{selected.id}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Member</p>
                <p className="text-xs text-gray-800 mt-0.5 font-medium">{selected.memberName}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Date</p>
                <p className="text-xs text-gray-700 mt-0.5">{selected.date}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Billed</p>
                <p className="text-xs text-gray-800 mt-0.5 font-medium">${selected.billedAmount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Allowed</p>
                <p className="text-xs text-gray-700 mt-0.5">${selected.allowedAmount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Paid</p>
                <p className="text-xs text-success-600 mt-0.5 font-semibold">${selected.paidAmount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Risk Score</p>
                <p className={clsx('text-xs mt-0.5', riskColor(selected.riskScore))}>{selected.riskScore}/100</p>
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Provider</p>
              <p className="text-xs text-gray-700 mt-0.5">{selected.provider}</p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold">Description</p>
              <p className="text-xs text-gray-700 mt-0.5">{selected.description}</p>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold mb-1.5">Status</p>
              <span className={clsx('badge text-[10px] flex items-center gap-1 w-fit', statusConfig[selected.status].classes)}>
                {statusConfig[selected.status].icon}
                {statusConfig[selected.status].label}
              </span>
            </div>

            {selected.flags.length > 0 && (
              <div>
                <p className="text-[10px] uppercase tracking-wide text-gray-400 font-semibold mb-1.5">Flags</p>
                <ul className="space-y-1">
                  {selected.flags.map((flag) => (
                    <li key={flag} className="flex items-start gap-1.5">
                      <AlertTriangle size={11} className="text-orange-500 mt-0.5 flex-shrink-0" />
                      <span className="text-[11px] text-orange-700">{flag}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button className="btn-primary flex-1 justify-center text-xs py-2">Review</button>
              <button className="btn-secondary flex-1 justify-center text-xs py-2">Escalate</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
