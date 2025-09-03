import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user_123',
    walletAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRrx3VVV8n',
    apiKey: 'sk_test_123456789',
    subscriptionPlan: 'advanced'
  },
  transactions: [
    {
      transactionId: 'tx_001',
      senderAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRrx3VVV8n',
      recipientAddress: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
      amount: 1.5,
      currency: 'SOL',
      fee: 0.000005,
      timestamp: new Date('2024-01-15T10:30:00'),
      status: 'completed',
      isFraudulent: false
    },
    {
      transactionId: 'tx_002',
      senderAddress: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
      recipientAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRrx3VVV8n',
      amount: 0.8,
      currency: 'SOL',
      fee: 0.000003,
      timestamp: new Date('2024-01-15T11:15:00'),
      status: 'pending',
      isFraudulent: false
    },
    {
      transactionId: 'tx_003',
      senderAddress: 'FraudWallet123456789abcdef',
      recipientAddress: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRrx3VVV8n',
      amount: 10.0,
      currency: 'SOL',
      fee: 0.000001,
      timestamp: new Date('2024-01-15T12:00:00'),
      status: 'blocked',
      isFraudulent: true
    }
  ],
  aiModelConfig: {
    modelName: 'solana-fee-optimizer-v2',
    parameters: {
      aggressiveness: 0.7,
      riskTolerance: 0.3,
      maxFeeMultiplier: 2.0
    },
    version: '2.1.0'
  },
  metrics: {
    totalVolume: 127894.32,
    feesSaved: 892.45,
    fraudPrevented: 12,
    successRate: 98.7
  },
  activeTab: 'dashboard'
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload }
    case 'ADD_TRANSACTION':
      return { 
        ...state, 
        transactions: [action.payload, ...state.transactions]
      }
    case 'UPDATE_AI_CONFIG':
      return {
        ...state,
        aiModelConfig: { ...state.aiModelConfig, ...action.payload }
      }
    case 'UPDATE_METRICS':
      return {
        ...state,
        metrics: { ...state.metrics, ...action.payload }
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}