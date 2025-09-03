import React from 'react'
import { useApp } from '../context/AppContext'
import { BellIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function Header() {
  const { state } = useApp()

  const getPageTitle = () => {
    switch (state.activeTab) {
      case 'dashboard': return 'Dashboard'
      case 'transactions': return 'Transactions'
      case 'optimizer': return 'Fee Optimizer'
      case 'fraud': return 'Fraud Detection'
      case 'analytics': return 'Analytics'
      case 'integration': return 'Integration Guide'
      case 'settings': return 'Settings'
      default: return 'Dashboard'
    }
  }

  return (
    <header className="bg-dark-surface/20 backdrop-blur-xl border-b border-white/10 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-dark-text">{getPageTitle()}</h1>
          <p className="text-sm text-dark-text-secondary mt-1">
            Manage your Solana payments with AI-powered optimization
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="bg-dark-surface/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-dark-text-secondary hover:text-dark-text transition-colors">
            <BellIcon className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Wallet Status */}
          <div className="glass-card px-4 py-2">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm text-dark-text">Connected</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}