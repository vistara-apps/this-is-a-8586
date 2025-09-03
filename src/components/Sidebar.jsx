import React from 'react'
import { useApp } from '../context/AppContext'
import {
  HomeIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  Cog6ToothIcon,
  ChartBarIcon,
  DocumentTextIcon,
  BoltIcon
} from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Dashboard', id: 'dashboard', icon: HomeIcon },
  { name: 'Transactions', id: 'transactions', icon: CreditCardIcon },
  { name: 'Fee Optimizer', id: 'optimizer', icon: BoltIcon },
  { name: 'Fraud Detection', id: 'fraud', icon: ShieldCheckIcon },
  { name: 'Analytics', id: 'analytics', icon: ChartBarIcon },
  { name: 'Integration', id: 'integration', icon: DocumentTextIcon },
  { name: 'Settings', id: 'settings', icon: Cog6ToothIcon },
]

export default function Sidebar() {
  const { state, dispatch } = useApp()

  return (
    <div className="w-64 bg-dark-surface/30 backdrop-blur-xl border-r border-white/10">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center px-6 py-4 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <BoltIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text">Solana AI Pay</h1>
              <p className="text-xs text-dark-text-secondary">AI-Powered Payments</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = state.activeTab === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: item.id })}
                className={`nav-item w-full text-left ${isActive ? 'active' : 'text-dark-text-secondary hover:text-dark-text'}`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </button>
            )
          })}
        </nav>

        {/* User Info */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-dark-text truncate">Developer</p>
              <p className="text-xs text-dark-text-secondary truncate">Advanced Plan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}