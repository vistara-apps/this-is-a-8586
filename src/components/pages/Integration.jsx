import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { ClipboardDocumentIcon, CodeBracketIcon, DocumentTextIcon } from '@heroicons/react/24/outline'

export default function Integration() {
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('quickstart')
  const [copiedText, setCopiedText] = useState('')

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text)
    setCopiedText(label)
    setTimeout(() => setCopiedText(''), 2000)
  }

  const jsExample = `import { SolanaAIPay } from '@solana-ai-pay/sdk';

const aiPay = new SolanaAIPay({
  apiKey: '${state.user.apiKey}',
  network: 'mainnet-beta'
});

// Send optimized payment
const transaction = await aiPay.sendPayment({
  to: 'recipient_wallet_address',
  amount: 1.5, // SOL
  optimizeFees: true,
  fraudCheck: true
});

console.log('Transaction:', transaction.id);`

  const pythonExample = `from solana_ai_pay import SolanaAIPay

ai_pay = SolanaAIPay(
    api_key="${state.user.apiKey}",
    network="mainnet-beta"
)

# Send optimized payment
transaction = ai_pay.send_payment(
    to="recipient_wallet_address",
    amount=1.5,  # SOL
    optimize_fees=True,
    fraud_check=True
)

print(f"Transaction: {transaction.id}")`

  const curlExample = `curl -X POST https://api.solana-ai-pay.com/v1/payments \\
  -H "Authorization: Bearer ${state.user.apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "recipient_wallet_address",
    "amount": 1.5,
    "currency": "SOL",
    "optimize_fees": true,
    "fraud_check": true
  }'`

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-dark-text">Developer Integration</h2>
        <p className="text-dark-text-secondary">Get started with Solana AI Pay in minutes</p>
      </div>

      {/* API Key Section */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-dark-text mb-4">API Configuration</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-dark-text mb-2">API Key</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={state.user.apiKey}
                readOnly
                className="flex-1 bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-sm text-dark-text font-mono"
              />
              <button
                onClick={() => copyToClipboard(state.user.apiKey, 'API Key')}
                className="p-2 text-dark-text-secondary hover:text-dark-text transition-colors"
              >
                <ClipboardDocumentIcon className="w-5 h-5" />
              </button>
            </div>
            {copiedText === 'API Key' && (
              <p className="text-xs text-green-400 mt-1">Copied to clipboard!</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-dark-text mb-2">Wallet Address</label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={state.user.walletAddress}
                readOnly
                className="flex-1 bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-sm text-dark-text font-mono"
              />
              <button
                onClick={() => copyToClipboard(state.user.walletAddress, 'Wallet')}
                className="p-2 text-dark-text-secondary hover:text-dark-text transition-colors"
              >
                <ClipboardDocumentIcon className="w-5 h-5" />
              </button>
            </div>
            {copiedText === 'Wallet' && (
              <p className="text-xs text-green-400 mt-1">Copied to clipboard!</p>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-dark-surface/30 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('quickstart')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'quickstart'
              ? 'bg-purple-500/20 text-purple-400'
              : 'text-dark-text-secondary hover:text-dark-text'
          }`}
        >
          Quick Start
        </button>
        <button
          onClick={() => setActiveTab('sdks')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'sdks'
              ? 'bg-purple-500/20 text-purple-400'
              : 'text-dark-text-secondary hover:text-dark-text'
          }`}
        >
          SDKs & Libraries
        </button>
        <button
          onClick={() => setActiveTab('api')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
            activeTab === 'api'
              ? 'bg-purple-500/20 text-purple-400'
              : 'text-dark-text-secondary hover:text-dark-text'
          }`}
        >
          REST API
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'quickstart' && (
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Getting Started</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-xs font-bold text-white">1</div>
                <div>
                  <h4 className="font-medium text-dark-text">Install the SDK</h4>
                  <p className="text-sm text-dark-text-secondary mt-1">Choose your preferred language and install our SDK</p>
                  <div className="mt-2 p-3 bg-dark-surface/50 rounded-lg">
                    <code className="text-sm text-green-400">npm install @solana-ai-pay/sdk</code>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-xs font-bold text-white">2</div>
                <div>
                  <h4 className="font-medium text-dark-text">Initialize the Client</h4>
                  <p className="text-sm text-dark-text-secondary mt-1">Set up the client with your API key</p>
                  <div className="mt-2 p-3 bg-dark-surface/50 rounded-lg">
                    <code className="text-sm text-cyan-400">const aiPay = new SolanaAIPay({{ apiKey: 'your_api_key' }})</code>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-xs font-bold text-white">3</div>
                <div>
                  <h4 className="font-medium text-dark-text">Send Your First Payment</h4>
                  <p className="text-sm text-dark-text-secondary mt-1">Start processing optimized payments with fraud protection</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Example: Send Payment with AI Optimization</h3>
            <div className="space-y-4">
              <div className="relative">
                <pre className="bg-dark-surface/70 rounded-lg p-4 overflow-x-auto text-sm">
                  <code className="text-dark-text">{jsExample}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard(jsExample, 'JS Example')}
                  className="absolute top-3 right-3 p-2 text-dark-text-secondary hover:text-dark-text transition-colors"
                >
                  <ClipboardDocumentIcon className="w-4 h-4" />
                </button>
              </div>
              {copiedText === 'JS Example' && (
                <p className="text-xs text-green-400">Code copied to clipboard!</p>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sdks' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <CodeBracketIcon className="w-6 h-6 text-yellow-400" />
                <h3 className="text-lg font-semibold text-dark-text">JavaScript / TypeScript</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-dark-surface/50 rounded-lg">
                  <code className="text-sm text-green-400">npm install @solana-ai-pay/sdk</code>
                </div>
                <div className="relative">
                  <pre className="bg-dark-surface/70 rounded-lg p-4 overflow-x-auto text-xs">
                    <code className="text-dark-text">{jsExample}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard(jsExample, 'JS SDK')}
                    className="absolute top-2 right-2 p-1 text-dark-text-secondary hover:text-dark-text transition-colors"
                  >
                    <ClipboardDocumentIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-6 h-6 text-blue-400">🐍</div>
                <h3 className="text-lg font-semibold text-dark-text">Python</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-dark-surface/50 rounded-lg">
                  <code className="text-sm text-green-400">pip install solana-ai-pay</code>
                </div>
                <div className="relative">
                  <pre className="bg-dark-surface/70 rounded-lg p-4 overflow-x-auto text-xs">
                    <code className="text-dark-text">{pythonExample}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard(pythonExample, 'Python SDK')}
                    className="absolute top-2 right-2 p-1 text-dark-text-secondary hover:text-dark-text transition-colors"
                  >
                    <ClipboardDocumentIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">SDK Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <BoltIcon className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="font-medium text-dark-text">Fee Optimization</h4>
                <p className="text-sm text-dark-text-secondary mt-1">Automatic fee calculation based on network conditions</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <div className="text-2xl">🛡️</div>
                </div>
                <h4 className="font-medium text-dark-text">Fraud Protection</h4>
                <p className="text-sm text-dark-text-secondary mt-1">AI-powered transaction monitoring and blocking</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <div className="text-2xl">🔄</div>
                </div>
                <h4 className="font-medium text-dark-text">Auto Retry</h4>
                <p className="text-sm text-dark-text-secondary mt-1">Intelligent retry logic for failed transactions</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'api' && (
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">REST API Endpoints</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-mono rounded">POST</span>
                  <code className="text-sm text-dark-text">/v1/payments</code>
                </div>
                <p className="text-sm text-dark-text-secondary mb-3">Send a new payment with AI optimization</p>
                <div className="relative">
                  <pre className="bg-dark-surface/70 rounded-lg p-4 overflow-x-auto text-sm">
                    <code className="text-dark-text">{curlExample}</code>
                  </pre>
                  <button
                    onClick={() => copyToClipboard(curlExample, 'CURL Example')}
                    className="absolute top-3 right-3 p-2 text-dark-text-secondary hover:text-dark-text transition-colors"
                  >
                    <ClipboardDocumentIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs font-mono rounded">GET</span>
                  <code className="text-sm text-dark-text">/v1/payments/:id</code>
                </div>
                <p className="text-sm text-dark-text-secondary">Get payment status and details</p>
              </div>

              <div>
                <div className="flex items-center space-x-3 mb-3">
                  <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-mono rounded">GET</span>
                  <code className="text-sm text-dark-text">/v1/fees/estimate</code>
                </div>
                <p className="text-sm text-dark-text-secondary">Get optimized fee estimate for a transaction</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Authentication</h3>
            <p className="text-sm text-dark-text-secondary mb-4">
              All API requests require authentication using your API key in the Authorization header:
            </p>
            <div className="p-3 bg-dark-surface/50 rounded-lg">
              <code className="text-sm text-cyan-400">Authorization: Bearer {state.user.apiKey}</code>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-dark-text mb-4">Rate Limits</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-dark-surface/30 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">1000</div>
                <div className="text-sm text-dark-text-secondary">Requests per hour</div>
              </div>
              <div className="text-center p-4 bg-dark-surface/30 rounded-lg">
                <div className="text-2xl font-bold text-cyan-400">100</div>
                <div className="text-sm text-dark-text-secondary">Payments per minute</div>
              </div>
              <div className="text-center p-4 bg-dark-surface/30 rounded-lg">
                <div className="text-2xl font-bold text-green-400">99.9%</div>
                <div className="text-sm text-dark-text-secondary">Uptime SLA</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Documentation Links */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-dark-text mb-4">Additional Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="#" className="flex items-center space-x-3 p-4 bg-dark-surface/30 rounded-lg hover:bg-dark-surface/50 transition-colors">
            <DocumentTextIcon className="w-6 h-6 text-purple-400" />
            <div>
              <div className="font-medium text-dark-text">Full Documentation</div>
              <div className="text-sm text-dark-text-secondary">Complete API reference</div>
            </div>
          </a>
          
          <a href="#" className="flex items-center space-x-3 p-4 bg-dark-surface/30 rounded-lg hover:bg-dark-surface/50 transition-colors">
            <CodeBracketIcon className="w-6 h-6 text-cyan-400" />
            <div>
              <div className="font-medium text-dark-text">Code Examples</div>
              <div className="text-sm text-dark-text-secondary">Working sample applications</div>
            </div>
          </a>
          
          <a href="#" className="flex items-center space-x-3 p-4 bg-dark-surface/30 rounded-lg hover:bg-dark-surface/50 transition-colors">
            <div className="text-2xl">💬</div>
            <div>
              <div className="font-medium text-dark-text">Developer Support</div>
              <div className="text-sm text-dark-text-secondary">Get help from our team</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}