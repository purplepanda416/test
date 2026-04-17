import { useLocation } from 'react-router-dom'
import { Bell, Search, ChevronDown } from 'lucide-react'

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard': { title: 'Dashboard', subtitle: 'Overview of your healthcare analytics' },
  '/claims': { title: 'Claims Management', subtitle: 'Review and analyze insurance claims' },
  '/analytics': { title: 'Analytics', subtitle: 'Spend trends and cost insights' },
  '/members': { title: 'Members', subtitle: 'Enrolled member profiles and risk stratification' },
  '/settings': { title: 'Settings', subtitle: 'Platform configuration and preferences' },
}

export default function Header() {
  const { pathname } = useLocation()
  const page = pageTitles[pathname] ?? { title: 'FinHealth', subtitle: '' }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3.5 flex items-center justify-between flex-shrink-0">
      <div>
        <h1 className="text-lg font-bold text-gray-900">{page.title}</h1>
        <p className="text-xs text-gray-500">{page.subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search claims, members..."
            className="pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full" />
        </button>

        <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
          <div className="w-7 h-7 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-bold">
            AD
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-gray-800">Admin User</p>
            <p className="text-[10px] text-gray-400">Super Admin</p>
          </div>
          <ChevronDown size={14} className="text-gray-400" />
        </button>
      </div>
    </header>
  )
}
