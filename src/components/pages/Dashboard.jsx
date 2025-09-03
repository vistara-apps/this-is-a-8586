import React from 'react'
import { useApp } from '../../context/AppContext'
import MetricsCard from '../MetricsCard'
import TransactionChart from '../TransactionChart'
import RecentTransactions from '../RecentTransactions'
import FraudAlerts from '../FraudAlerts'

export default function Dashboard() {
  const { state } = useApp()
  const { metrics } = state

  const metricsData = [
    {
      title: 'Total Volume',
      value: `$${metrics.totalVolume.toLocaleString()}`,
      change: '+12.5%',
      positive: true,
      icon: '💰'
    },
    {
      title: 'Fees Saved',
      value: `$${metrics.feesSaved.toLocaleString()}`,
      change: '+8.2%',
      positive: true,
      icon: '⚡'
    },
    {
      title: 'Fraud Prevented',
      value: metrics.fraudPrevented.toString(),
      change: '-2.1%',
      positive: true,
      icon: '🛡️'
    },
    {
      title: 'Success Rate',
      value: `${metrics.successRate}%`,
      change: '+0.3%',
      positive: true,
      icon: '✅'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricsData.map((metric, index) => (
          <MetricsCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TransactionChart />
        <FraudAlerts />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions />
    </div>
  )
}