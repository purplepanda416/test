import { useState } from 'react'
import { Shield, Bell, Database, Users, Sliders, Check } from 'lucide-react'
import clsx from 'clsx'

interface ToggleProps {
  enabled: boolean
  onChange: (v: boolean) => void
}

function Toggle({ enabled, onChange }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={clsx(
        'relative inline-flex h-5 w-9 items-center rounded-full transition-colors',
        enabled ? 'bg-primary-600' : 'bg-gray-200',
      )}
    >
      <span
        className={clsx(
          'inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform',
          enabled ? 'translate-x-4.5' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}

export default function Settings() {
  const [saved, setSaved] = useState(false)
  const [alerts, setAlerts] = useState({
    flaggedClaims: true,
    highRiskMember: true,
    weeklyReport: false,
    duplicateBilling: true,
    priorAuth: false,
  })
  const [thresholds, setThresholds] = useState({
    riskScore: 70,
    duplicateWindow: 90,
    highCostThreshold: 5000,
  })
  const [compliance, setCompliance] = useState({
    hipaaAuditLog: true,
    ssoEnabled: true,
    twoFactor: true,
    dataRetention: '7 years',
    encryptionStandard: 'AES-256',
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Alerts */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Bell className="w-4 h-4 text-primary-600" />
          <h3 className="text-sm font-bold text-gray-800">Alert Configuration</h3>
        </div>
        <div className="space-y-4">
          {[
            { key: 'flaggedClaims', label: 'Flagged Claims', desc: 'Alert when new claims are flagged by AI risk engine' },
            { key: 'highRiskMember', label: 'High-Risk Member Activity', desc: 'Notify when high-risk members file new claims above $2,000' },
            { key: 'weeklyReport', label: 'Weekly Digest Report', desc: 'Receive weekly email summary of plan spend and activity' },
            { key: 'duplicateBilling', label: 'Duplicate Billing Detection', desc: 'Real-time alerts for suspected duplicate billing patterns' },
            { key: 'priorAuth', label: 'Prior Authorization Gaps', desc: 'Alert when procedures missing required prior authorization' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-gray-800">{label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
              </div>
              <Toggle
                enabled={alerts[key as keyof typeof alerts]}
                onChange={(v) => setAlerts((a) => ({ ...a, [key]: v }))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Risk Thresholds */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Sliders className="w-4 h-4 text-primary-600" />
          <h3 className="text-sm font-bold text-gray-800">Risk & Detection Thresholds</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Flag Risk Score ≥
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={50}
                max={100}
                value={thresholds.riskScore}
                onChange={(e) => setThresholds((t) => ({ ...t, riskScore: +e.target.value }))}
                className="flex-1 accent-primary-600"
              />
              <span className="text-sm font-bold text-primary-600 w-8 text-right">{thresholds.riskScore}</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">Claims above this score are auto-flagged</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Duplicate Window (days)
            </label>
            <input
              type="number"
              value={thresholds.duplicateWindow}
              onChange={(e) => setThresholds((t) => ({ ...t, duplicateWindow: +e.target.value }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <p className="text-[11px] text-gray-400 mt-1">Lookback window for duplicate detection</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              High-Cost Threshold ($)
            </label>
            <input
              type="number"
              value={thresholds.highCostThreshold}
              onChange={(e) => setThresholds((t) => ({ ...t, highCostThreshold: +e.target.value }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <p className="text-[11px] text-gray-400 mt-1">Claims above this trigger high-cost review</p>
          </div>
        </div>
      </div>

      {/* Compliance */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Shield className="w-4 h-4 text-primary-600" />
          <h3 className="text-sm font-bold text-gray-800">Compliance & Security</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'HIPAA Audit Logging', value: compliance.hipaaAuditLog ? 'Enabled' : 'Disabled', ok: compliance.hipaaAuditLog },
            { label: 'Single Sign-On (SSO)', value: compliance.ssoEnabled ? 'Enabled' : 'Disabled', ok: compliance.ssoEnabled },
            { label: 'Multi-Factor Authentication', value: compliance.twoFactor ? 'Required' : 'Optional', ok: compliance.twoFactor },
            { label: 'Data Retention Policy', value: compliance.dataRetention, ok: true },
            { label: 'Encryption Standard', value: compliance.encryptionStandard, ok: true },
            { label: 'SOC 2 Type II', value: 'Certified', ok: true },
          ].map(({ label, value, ok }) => (
            <div key={label} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <span className="text-xs text-gray-600">{label}</span>
              <div className="flex items-center gap-1.5">
                <Check size={12} className={ok ? 'text-success-500' : 'text-gray-300'} />
                <span className="text-xs font-medium text-gray-800">{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Plan Info */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Database className="w-4 h-4 text-primary-600" />
          <h3 className="text-sm font-bold text-gray-800">Plan Information</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Plan Name', value: 'Acme Corp Health Plan' },
            { label: 'Plan Year', value: '2024–2025' },
            { label: 'Plan Type', value: 'Self-Funded (ERISA)' },
            { label: 'TPA', value: 'FinHealth Analytics' },
            { label: 'Renewal Date', value: 'January 1, 2026' },
            { label: 'Account ID', value: 'ACC-20190847' },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
              <span className="text-xs text-gray-500">{label}</span>
              <span className="text-xs font-medium text-gray-800">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Users className="w-4 h-4 text-primary-600" />
          <h3 className="text-sm font-bold text-gray-800">Team Access</h3>
        </div>
        <div className="space-y-3">
          {[
            { name: 'Admin User', email: 'admin@acmecorp.com', role: 'Super Admin' },
            { name: 'Finance Director', email: 'finance@acmecorp.com', role: 'Analyst' },
            { name: 'HR Manager', email: 'hr@acmecorp.com', role: 'Viewer' },
          ].map((u) => (
            <div key={u.email} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold">
                  {u.name[0]}
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-800">{u.name}</p>
                  <p className="text-[11px] text-gray-400">{u.email}</p>
                </div>
              </div>
              <span className="badge bg-gray-100 text-gray-600 text-[10px]">{u.role}</span>
            </div>
          ))}
        </div>
        <button className="btn-secondary text-xs mt-4">+ Invite Team Member</button>
      </div>

      {/* Save */}
      <div className="flex justify-end gap-3">
        <button className="btn-secondary">Cancel</button>
        <button onClick={handleSave} className={clsx('btn-primary', saved && 'bg-success-600 hover:bg-success-600')}>
          {saved ? <><Check size={14} /> Saved!</> : 'Save Changes'}
        </button>
      </div>
    </div>
  )
}
