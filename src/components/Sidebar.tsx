import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  FileText,
  BarChart3,
  Users,
  Settings,
  HeartPulse,
  Shield,
} from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/claims', label: 'Claims', icon: FileText },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/members', label: 'Members', icon: Users },
]

export default function Sidebar() {
  return (
    <aside className="w-60 flex-shrink-0 bg-white border-r border-gray-200 flex flex-col">
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary-600">
          <HeartPulse className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="text-base font-bold text-gray-900">FinHealth</span>
          <p className="text-[10px] text-gray-400 leading-tight">Analytics Platform</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
          Main
        </p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={clsx('w-4.5 h-4.5', isActive ? 'text-primary-600' : 'text-gray-400')}
                  size={18}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}

        <p className="px-3 pt-4 pb-1 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
          System
        </p>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
            )
          }
        >
          {({ isActive }) => (
            <>
              <Settings
                className={clsx('w-4.5 h-4.5', isActive ? 'text-primary-600' : 'text-gray-400')}
                size={18}
              />
              Settings
            </>
          )}
        </NavLink>
      </nav>

      <div className="mx-3 mb-4 p-3 rounded-lg bg-primary-50 border border-primary-100">
        <div className="flex items-center gap-2 mb-1">
          <Shield className="w-4 h-4 text-primary-600" />
          <span className="text-xs font-semibold text-primary-800">HIPAA Compliant</span>
        </div>
        <p className="text-[10px] text-primary-600 leading-relaxed">
          All data encrypted at rest and in transit. SOC 2 Type II certified.
        </p>
      </div>
    </aside>
  )
}
