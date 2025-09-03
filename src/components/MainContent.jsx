import React from 'react'
import { useApp } from '../context/AppContext'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import FeeOptimizer from './pages/FeeOptimizer'
import FraudDetection from './pages/FraudDetection'
import Analytics from './pages/Analytics'
import Integration from './pages/Integration'
import Settings from './pages/Settings'

export default function MainContent() {
  const { state } = useApp()

  const renderContent = () => {
    switch (state.activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'transactions':
        return <Transactions />
      case 'optimizer':
        return <FeeOptimizer />
      case 'fraud':
        return <FraudDetection />
      case 'analytics':
        return <Analytics />
      case 'integration':
        return <Integration />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <main className="flex-1 overflow-auto p-6">
      <div className="max-w-7xl mx-auto">
        {renderContent()}
      </div>
    </main>
  )
}