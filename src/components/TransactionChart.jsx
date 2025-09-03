import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Jan', volume: 4000, fees: 240 },
  { name: 'Feb', volume: 3000, fees: 139 },
  { name: 'Mar', volume: 2000, fees: 980 },
  { name: 'Apr', volume: 2780, fees: 390 },
  { name: 'May', volume: 1890, fees: 480 },
  { name: 'Jun', volume: 2390, fees: 380 },
  { name: 'Jul', volume: 3490, fees: 430 },
]

export default function TransactionChart() {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-dark-text">Transaction Volume</h3>
        <div className="flex space-x-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
            <span className="text-dark-text-secondary">Volume</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-cyan-400 rounded-full mr-2"></div>
            <span className="text-dark-text-secondary">Fees</span>
          </div>
        </div>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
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
            <Line 
              type="monotone" 
              dataKey="volume" 
              stroke="#a855f7" 
              strokeWidth={3}
              dot={{ fill: '#a855f7', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, stroke: '#a855f7', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="fees" 
              stroke="#06b6d4" 
              strokeWidth={3}
              dot={{ fill: '#06b6d4', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, stroke: '#06b6d4', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}