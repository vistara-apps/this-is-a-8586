import React from 'react'
import { useApp } from '../../context/AppContext'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export default function Analytics() {
  const { state } = useApp()

  const volumeData = [
    { name: 'Jan', volume: 4000, transactions: 240, fees: 120 },
    { name: 'Feb', volume: 3000, transactions: 139, fees: 98 },
    { name: 'Mar', volume: 2000, transactions: 980, fees: 180 },
    { name: 'Apr', volume: 2780, transactions: 390, fees: 150 },
    { name: 'May', volume: 1890, transactions: 480, fees: 200 },
    { name: 'Jun', volume: 2390, transactions: 380, fees: 170 },
    { name: 'Jul', volume: 3490, transactions: 430, fees: 190 },
  ]

  const pieData = [
    { name: 'Completed', value: 85, color: '#10b981' },
    { name: 'Pending', value: 12, color: '#f59e0b' },
    { name: 'Failed', value: 2, color: '#ef4444' },
    { name: 'Blocked', value: 1, color: '#8b5cf6' },
  ]

  const performanceMetrics = [
    { title: 'Total Volume', value: '$127,894.32', trend: '+12.5%', positive: true },
    { title: 'Transaction Count', value: '2,847', trend: '+8.7%', positive: true },
    { title: 'Success Rate', value: '98.7%', trend: '+0.3%', positive: true },
    { title: 'Avg Fee Savings', value: '38.7%', trend: '+2.1%', positive: true },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-dark-text">Analytics Dashboard</h2>
        <p className="text-dark-text-secondary">Comprehensive insights into your payment performance</p>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <div key={index} className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">{metric.title}</p>
                <p className="text-2xl font-bold text-dark-text mt-2">{metric.value}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                    {metric.trend}
                  </span>
                  <span className="text-xs text-dark-text-secondary ml-2">vs last month</span>
                </div>
              </div>
              <div className="text-3xl">📊</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Volume Trend */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-6">Volume Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="volume" 
                  stroke="#8b5cf6" 
                  fill="url(#volumeGradient)" 
                  strokeWidth={2}
                />
                <defs>
                  <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Transaction Status */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-6">Transaction Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {pieData.map((entry, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: entry.color }}
                ></div>
                <span className="text-sm text-dark-text-secondary">{entry.name}</span>
                <span className="text-sm font-medium text-dark-text">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction History Chart */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-dark-text mb-6">Transaction History & Fees</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={volumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }}
              />
              <Bar dataKey="transactions" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              <Bar dataKey="fees" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex space-x-6 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-cyan-400 rounded"></div>
            <span className="text-sm text-dark-text-secondary">Transactions</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded"></div>
            <span className="text-sm text-dark-text-secondary">Fees (SOL)</span>
          </div>
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Fee Optimization</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-dark-text-secondary">Original Fees</span>
              <span className="text-sm font-medium text-red-400">$1,247.83</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-dark-text-secondary">Optimized Fees</span>
              <span className="text-sm font-medium text-green-400">$892.45</span>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-dark-text">Total Saved</span>
                <span className="text-lg font-bold text-green-400">$355.38</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-dark-text-secondary">Savings Rate</span>
                <span className="text-sm font-medium text-purple-400">28.5%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Security Stats</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-dark-text-secondary">Threats Detected</span>
              <span className="text-sm font-medium text-red-400">127</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-dark-text-secondary">Auto-Blocked</span>
              <span className="text-sm font-medium text-orange-400">89</span>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-dark-text">Detection Rate</span>
                <span className="text-lg font-bold text-green-400">99.7%</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-dark-text-secondary">False Positives</span>
                <span className="text-sm font-medium text-blue-400">0.3%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-4">Network Health</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-dark-text-secondary">Avg Confirmation Time</span>
              <span className="text-sm font-medium text-green-400">2.3s</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-dark-text-secondary">Network Congestion</span>
              <span className="text-sm font-medium text-blue-400">Low</span>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-dark-text">Uptime</span>
                <span className="text-lg font-bold text-green-400">99.9%</span>
              </div>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs text-dark-text-secondary">Last 30 days</span>
                <span className="text-sm font-medium text-purple-400">Excellent</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}