import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { ShieldCheckIcon, ExclamationTriangleIcon, EyeIcon } from '@heroicons/react/24/outline'

export default function FraudDetection() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('alerts')

  const fraudMetrics = [
    { title: 'Threats Blocked', value: '127', change: '+23%', positive: true },
    { title: 'False Positives', value: '3', change: '-12%', positive: true },
    { title: 'Detection Rate', value: '99.7%', change: '+0.2%', positive: true },
    { title: 'Response Time', value: '0.3s', change: '-15%', positive: true }
  ]

  const recentAlerts = [
    {
      id: 1,
      severity: 'high',
      type: 'Suspicious Pattern',
      description: 'Multiple large transactions from new wallet',
      wallet: '7xKXtg2...VVV8n',
      amount: '50.0 SOL',
      timestamp: '2 min ago',
      status: 'blocked'
    },
    {
      id: 2,
      severity: 'medium',
      type: 'Velocity Check',
      description: 'Rapid succession of transactions detected',
      wallet: '9WzDXw...AWWM',
      amount: '5.2 SOL',
      timestamp: '15 min ago',
      status: 'reviewing'
    },
    {
      id: 3,
      severity: 'low',
      type: 'Geographic Anomaly',
      description: 'Transaction from unusual location',
      wallet: 'HxPLMs...8K7q',
      amount: '2.1 SOL',
      timestamp: '1 hour ago',
      status: 'cleared'
    }
  ]

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-400 bg-red-500/20 border-red-500/30'
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30'
      case 'low': return 'text-blue-400 bg-blue-500/20 border-blue-500/30'
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'blocked': return 'text-red-400 bg-red-500/20'
      case 'reviewing': return 'text-yellow-400 bg-yellow-500/20'
      case 'cleared': return 'text-green-400 bg-green-500/20'
      default: return 'text-gray-400 bg-gray-500/20'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-dark-text">AI Fraud Detection</h2>
          <p className="text-dark-text-secondary">Real-time protection against fraudulent transactions</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="glass-card px-4 py-2">
            <div className="flex items-center space-x-2">
              <ShieldCheckIcon className="w-5 h-5 text-green-400" />
              <span className="text-sm text-dark-text">Protection Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {fraudMetrics.map((metric, index) => (
          <div key={index} className="glass-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary">{metric.title}</p>
                <p className="text-2xl font-bold text-dark-text mt-2">{metric.value}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm ${metric.positive ? 'text-green-400' : 'text-red-400'}`}>
                    {metric.change}
                  </span>
                  <span className="text-xs text-dark-text-secondary ml-2">vs last week</span>
                </div>
              </div>
              <ShieldCheckIcon className="w-8 h-8 text-purple-400" />
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-dark-surface/30 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('alerts')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'alerts'
              ? 'bg-purple-500/20 text-purple-400'
              : 'text-dark-text-secondary hover:text-dark-text'
          }`}
        >
          Security Alerts
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'rules'
              ? 'bg-purple-500/20 text-purple-400'
              : 'text-dark-text-secondary hover:text-dark-text'
          }`}
        >
          Detection Rules
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'analytics'
              ? 'bg-purple-500/20 text-purple-400'
              : 'text-dark-text-secondary hover:text-dark-text'
          }`}
        >
          Analytics
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'alerts' && (
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-6">Recent Security Alerts</h3>
          
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="border border-white/10 rounded-lg p-4 hover:bg-white/5 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`w-3 h-3 rounded-full mt-2 ${
                      alert.severity === 'high' ? 'bg-red-400' :
                      alert.severity === 'medium' ? 'bg-yellow-400' :
                      'bg-blue-400'
                    }`}></div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`px-2 py-1 text-xs rounded-full border ${getSeverityColor(alert.severity)}`}>
                          {alert.severity.toUpperCase()}
                        </span>
                        <span className="text-sm font-medium text-dark-text">{alert.type}</span>
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(alert.status)}`}>
                          {alert.status}
                        </span>
                      </div>
                      
                      <p className="text-dark-text mb-2">{alert.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-dark-text-secondary">
                        <span>Wallet: <code className="text-purple-400">{alert.wallet}</code></span>
                        <span>Amount: <span className="text-dark-text">{alert.amount}</span></span>
                        <span>{alert.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="text-dark-text-secondary hover:text-dark-text">
                    <EyeIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'rules' && (
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-6">Detection Rules Configuration</h3>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium text-dark-text">Transaction Velocity</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-dark-text-secondary">Max transactions per minute</span>
                    <input
                      type="number"
                      defaultValue="10"
                      className="w-20 bg-dark-surface/50 border border-white/10 rounded px-3 py-1 text-sm text-dark-text"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-dark-text-secondary">Max amount per hour (SOL)</span>
                    <input
                      type="number"
                      defaultValue="100"
                      className="w-20 bg-dark-surface/50 border border-white/10 rounded px-3 py-1 text-sm text-dark-text"
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-medium text-dark-text">Risk Scoring</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-dark-text-secondary">High risk threshold</span>
                    <input
                      type="number"
                      defaultValue="85"
                      min="0"
                      max="100"
                      className="w-20 bg-dark-surface/50 border border-white/10 rounded px-3 py-1 text-sm text-dark-text"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-dark-text-secondary">Auto-block threshold</span>
                    <input
                      type="number"
                      defaultValue="95"
                      min="0"
                      max="100"
                      className="w-20 bg-dark-surface/50 border border-white/10 rounded px-3 py-1 text-sm text-dark-text"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-white/10">
              <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white py-2 px-6 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 font-medium">
                Update Rules
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-dark-text mb-6">Threat Distribution</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dark-text">Suspicious Patterns</span>
                  <span className="text-sm font-medium text-red-400">45%</span>
                </div>
                <div className="w-full bg-dark-surface rounded-full h-2">
                  <div className="bg-red-400 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dark-text">Velocity Violations</span>
                  <span className="text-sm font-medium text-yellow-400">30%</span>
                </div>
                <div className="w-full bg-dark-surface rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dark-text">Geographic Anomalies</span>
                  <span className="text-sm font-medium text-blue-400">25%</span>
                </div>
                <div className="w-full bg-dark-surface rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-dark-text mb-6">Response Actions</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                  <div>
                    <div className="text-sm font-medium text-red-400">Auto-Blocked</div>
                    <div className="text-xs text-dark-text-secondary">High confidence threats</div>
                  </div>
                  <div className="text-2xl font-bold text-red-400">89</div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                  <div>
                    <div className="text-sm font-medium text-yellow-400">Under Review</div>
                    <div className="text-xs text-dark-text-secondary">Manual verification needed</div>
                  </div>
                  <div className="text-2xl font-bold text-yellow-400">23</div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div>
                    <div className="text-sm font-medium text-green-400">Cleared</div>
                    <div className="text-xs text-dark-text-secondary">False positives resolved</div>
                  </div>
                  <div className="text-2xl font-bold text-green-400">15</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}