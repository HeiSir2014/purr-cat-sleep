import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Clock, Settings } from 'lucide-react'

const Navigation: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    {
      path: '/',
      icon: Home,
      label: '主页',
    },
    {
      path: '/alarm',
      icon: Clock,
      label: '闹钟',
    },
    {
      path: '/settings',
      icon: Settings,
      label: '设置',
    },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-night-800/80 backdrop-blur-md border-t border-white/10">
      <div className="container mx-auto px-4 py-3 max-w-md">
        <div className="flex justify-around">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'text-primary-400 bg-primary-500/20'
                    : 'text-night-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default Navigation 