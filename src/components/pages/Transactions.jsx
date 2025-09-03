import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { format } from 'date-fns'
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline'

export default function Transactions() {
  const { state } = useApp()
  const { transactions } = state
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filteredTransactions = transactions.filter(tx => {
    const matchesFilter = filter === 'all' || tx.status === filter
    const matchesSearch = search === '' || 
      tx.transactionId.toLowerCase().includes(search.toLowerCase()) ||
      tx.senderAddress.toLowerCase().includes(search.toLowerCase()) ||
      tx.recipientAddress.toLowerCase().includes(search.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-500/20 border-green-500/30'
      case 'pending': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30'
      case 'blocked': return 'text-red-400 bg-red-500/20 border-red-500/30'
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30'
    }
  }

  const truncateAddress = (address) => {
    return `${address.slice(0, 8)}...${address.slice(-6)}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-dark-text">Transaction History</h2>
          <p className="text-dark-text-secondary">Monitor and analyze all your Solana transactions</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="relative">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-text-secondary" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-dark-surface/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-purple-500/50 w-64"
            />
          </div>
          
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-sm text-dark-text focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="glass-card p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-sm font-medium text-dark-text-secondary py-4">Transaction ID</th>
                <th className="text-left text-sm font-medium text-dark-text-secondary py-4">From</th>
                <th className="text-left text-sm font-medium text-dark-text-secondary py-4">To</th>
                <th className="text-left text-sm font-medium text-dark-text-secondary py-4">Amount</th>
                <th className="text-left text-sm font-medium text-dark-text-secondary py-4">Fee</th>
                <th className="text-left text-sm font-medium text-dark-text-secondary py-4">Status</th>
                <th className="text-left text-sm font-medium text-dark-text-secondary py-4">Fraud Check</th>
                <th className="text-left text-sm font-medium text-dark-text-secondary py-4">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.transactionId} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 text-sm text-dark-text font-mono">
                    <button className="text-purple-400 hover:text-purple-300">
                      {truncateAddress(tx.transactionId)}
                    </button>
                  </td>
                  <td className="py-4 text-sm text-dark-text font-mono">
                    {truncateAddress(tx.senderAddress)}
                  </td>
                  <td className="py-4 text-sm text-dark-text font-mono">
                    {truncateAddress(tx.recipientAddress)}
                  </td>
                  <td className="py-4 text-sm text-dark-text font-semibold">
                    {tx.amount} {tx.currency}
                  </td>
                  <td className="py-4 text-sm text-dark-text-secondary">
                    {tx.fee.toFixed(6)} SOL
                  </td>
                  <td className="py-4">
                    <span className={`inline-flex px-3 py-1 text-xs rounded-full border ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className={`inline-flex px-3 py-1 text-xs rounded-full border ${
                      tx.isFraudulent 
                        ? 'text-red-400 bg-red-500/20 border-red-500/30' 
                        : 'text-green-400 bg-green-500/20 border-green-500/30'
                    }`}>
                      {tx.isFraudulent ? 'Flagged' : 'Safe'}
                    </span>
                  </td>
                  <td className="py-4 text-sm text-dark-text-secondary">
                    {format(tx.timestamp, 'MMM dd, yyyy HH:mm')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-dark-text-secondary">No transactions found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}