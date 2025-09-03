import React from 'react'

export default function MetricsCard({ title, value, change, positive, icon }) {
  return (
    <div className="glass-card p-6 hover:bg-dark-surface/70 transition-all duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-dark-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-dark-text mt-2">{value}</p>
          <div className="flex items-center mt-2">
            <span className={`text-sm ${positive ? 'text-green-400' : 'text-red-400'}`}>
              {change}
            </span>
            <span className="text-xs text-dark-text-secondary ml-2">vs last month</span>
          </div>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  )
}