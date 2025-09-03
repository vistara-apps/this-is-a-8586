import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { BoltIcon, Cog6ToothIcon } from '@heroicons/react/24/outline'

export default function FeeOptimizer() {
  const { state, dispatch } = useApp()
  const { aiModelConfig } = state
  const [localConfig, setLocalConfig] = useState(aiModelConfig.parameters)

  const handleConfigUpdate = () => {
    dispatch({
      type: 'UPDATE_AI_CONFIG',
      payload: { parameters: localConfig }
    })
  }

  const feeData = [
    { period: 'Last Hour', original: 0.000012, optimized: 0.000007, savings: 41.7 },
    { period: 'Last 6 Hours', original: 0.000015, optimized: 0.000009, savings: 40.0 },
    { period: 'Last 24 Hours', original: 0.000018, optimized: 0.000011, savings: 38.9 },
    { period: 'Last Week', original: 0.000020, optimized: 0.000013, savings: 35.0 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-dark-text">Smart Fee Optimization</h2>
          <p className="text-dark-text-secondary">AI-powered transaction fee optimization for Solana</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="glass-card px-4 py-2">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-dark-text">AI Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fee Optimization Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary">Total Saved</p>
              <p className="text-2xl font-bold text-green-400">$892.45</p>
            </div>
            <BoltIcon className="w-8 h-8 text-green-400" />
          </div>
        </div>
        
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary">Avg. Savings</p>
              <p className="text-2xl font-bold text-purple-400">38.7%</p>
            </div>
            <div className="text-2xl">📊</div>
          </div>
        </div>
        
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary">Optimized TXs</p>
              <p className="text-2xl font-bold text-cyan-400">2,847</p>
            </div>
            <div className="text-2xl">⚡</div>
          </div>
        </div>
        
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-dark-text-secondary">Success Rate</p>
              <p className="text-2xl font-bold text-blue-400">99.2%</p>
            </div>
            <div className="text-2xl">✅</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fee Performance Table */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-dark-text mb-6">Fee Performance</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Period</th>
                  <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Original</th>
                  <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Optimized</th>
                  <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Savings</th>
                </tr>
              </thead>
              <tbody>
                {feeData.map((row, index) => (
                  <tr key={index} className="border-b border-white/5">
                    <td className="py-3 text-sm text-dark-text">{row.period}</td>
                    <td className="py-3 text-sm text-red-400 font-mono">{row.original} SOL</td>
                    <td className="py-3 text-sm text-green-400 font-mono">{row.optimized} SOL</td>
                    <td className="py-3 text-sm text-green-400 font-semibold">+{row.savings}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Configuration */}
        <div className="glass-card p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Cog6ToothIcon className="w-5 h-5 text-dark-text" />
            <h3 className="text-lg font-semibold text-dark-text">AI Configuration</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Aggressiveness
              </label>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={localConfig.aggressiveness}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    aggressiveness: parseFloat(e.target.value)
                  })}
                  className="w-full h-2 bg-dark-surface rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-dark-text-secondary">
                  <span>Conservative</span>
                  <span className="text-purple-400">{localConfig.aggressiveness}</span>
                  <span>Aggressive</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Risk Tolerance
              </label>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={localConfig.riskTolerance}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    riskTolerance: parseFloat(e.target.value)
                  })}
                  className="w-full h-2 bg-dark-surface rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-dark-text-secondary">
                  <span>Low Risk</span>
                  <span className="text-cyan-400">{localConfig.riskTolerance}</span>
                  <span>High Risk</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">
                Max Fee Multiplier
              </label>
              <div className="space-y-2">
                <input
                  type="range"
                  min="1"
                  max="5"
                  step="0.1"
                  value={localConfig.maxFeeMultiplier}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    maxFeeMultiplier: parseFloat(e.target.value)
                  })}
                  className="w-full h-2 bg-dark-surface rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-dark-text-secondary">
                  <span>1x</span>
                  <span className="text-green-400">{localConfig.maxFeeMultiplier}x</span>
                  <span>5x</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleConfigUpdate}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-2 px-4 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 font-medium"
            >
              Update Configuration
            </button>
          </div>
        </div>
      </div>

      {/* Network Status */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-dark-text mb-6">Network Status & Recommendations</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <div className="w-8 h-8 bg-green-400 rounded-full"></div>
            </div>
            <h4 className="font-medium text-dark-text">Network Congestion</h4>
            <p className="text-sm text-green-400 mt-1">Low</p>
            <p className="text-xs text-dark-text-secondary mt-2">Optimal time for transactions</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <BoltIcon className="w-8 h-8 text-blue-400" />
            </div>
            <h4 className="font-medium text-dark-text">Recommended Fee</h4>
            <p className="text-sm text-blue-400 mt-1">0.000008 SOL</p>
            <p className="text-xs text-dark-text-secondary mt-2">95% success probability</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <div className="text-2xl">⏱️</div>
            </div>
            <h4 className="font-medium text-dark-text">Est. Confirmation</h4>
            <p className="text-sm text-purple-400 mt-1">~2.3 seconds</p>
            <p className="text-xs text-dark-text-secondary mt-2">Based on current conditions</p>
          </div>
        </div>
      </div>
    </div>
  )
}