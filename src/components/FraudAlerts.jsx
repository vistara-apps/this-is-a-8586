import React from 'react'
import { useApp } from '../context/AppContext'
import { ExclamationTriangleIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

export default function FraudAlerts() {
  const { state } = useApp()
  
  const alerts = [
    {
      id: 1,
      type: 'high',
      message: 'Suspicious transaction blocked from unknown wallet',
      timestamp: '2 minutes ago',
      action: 'Auto-blocked'
    },
    {
      id: 2,
      type: 'medium',
      message: 'Unusual transaction pattern detected',
      timestamp: '15 minutes ago',
      action: 'Under review'
    },
    {
      id: 3,
      type: 'low',
      message: 'Fee optimization saved 23% on recent transaction',
      timestamp: '1 hour ago',
      action: 'Optimized'
    }
  ]

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-dark-text">Security Alerts</h3>
        <span className="text-sm text-dark-text-secondary">Real-time monitoring</span>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-dark-surface/30 border border-white/5">
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              alert.type === 'high' ? 'bg-red-500/20 text-red-400' :
              alert.type === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-green-500/20 text-green-400'
            }`}>
              {alert.type === 'low' ? (
                <ShieldCheckIcon className="w-4 h-4" />
              ) : (
                <ExclamationTriangleIcon className="w-4 h-4" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm text-dark-text">{alert.message}</p>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-dark-text-secondary">{alert.timestamp}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  alert.action === 'Auto-blocked' ? 'bg-red-500/20 text-red-400' :
                  alert.action === 'Under review' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-green-500/20 text-green-400'
                }`}>
                  {alert.action}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 py-2 text-sm text-purple-400 hover:text-purple-300 transition-colors">
        View all alerts →
      </button>
    </div>
  )
}