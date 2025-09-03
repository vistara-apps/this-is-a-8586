import React from 'react'
import { useApp } from '../context/AppContext'
import { format } from 'date-fns'

export default function RecentTransactions() {
  const { state } = useApp()
  const { transactions } = state

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-500/20'
      case 'pending': return 'text-yellow-400 bg-yellow-500/20'
      case 'blocked': return 'text-red-400 bg-red-500/20'
      default: return 'text-gray-400 bg-gray-500/20'
    }
  }

  const truncateAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-dark-text">Recent Transactions</h3>
        <button className="text-sm text-purple-400 hover:text-purple-300">View all</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Transaction ID</th>
              <th className="text-left text-sm font-medium text-dark-text-secondary py-3">From</th>
              <th className="text-left text-sm font-medium text-dark-text-secondary py-3">To</th>
              <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Amount</th>
              <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Fee</th>
              <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Status</th>
              <th className="text-left text-sm font-medium text-dark-text-secondary py-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {transactions.slice(0, 5).map((tx) => (
              <tr key={tx.transactionId} className="border-b border-white/5">
                <td className="py-4 text-sm text-dark-text font-mono">
                  {truncateAddress(tx.transactionId)}
                </td>
                <td className="py-4 text-sm text-dark-text font-mono">
                  {truncateAddress(tx.senderAddress)}
                </td>
                <td className="py-4 text-sm text-dark-text font-mono">
                  {truncateAddress(tx.recipientAddress)}
                </td>
                <td className="py-4 text-sm text-dark-text">
                  {tx.amount} {tx.currency}
                </td>
                <td className="py-4 text-sm text-dark-text-secondary">
                  {tx.fee.toFixed(6)} SOL
                </td>
                <td className="py-4">
                  <span className={`inline-flex px-2 py-1 text-xs rounded-full ${getStatusColor(tx.status)}`}>
                    {tx.status}
                  </span>
                </td>
                <td className="py-4 text-sm text-dark-text-secondary">
                  {format(tx.timestamp, 'MMM dd, HH:mm')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}