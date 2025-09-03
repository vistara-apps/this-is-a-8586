import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { 
  UserCircleIcon, 
  KeyIcon, 
  CreditCardIcon, 
  BellIcon,
  ShieldCheckIcon,
  CogIcon
} from '@heroicons/react/24/outline'

export default function Settings() {
  const { state } = useApp()
  const [activeSection, setActiveSection] = useState('profile')

  const sections = [
    { id: 'profile', name: 'Profile', icon: UserCircleIcon },
    { id: 'api', name: 'API Keys', icon: KeyIcon },
    { id: 'billing', name: 'Billing', icon: CreditCardIcon },
    { id: 'notifications', name: 'Notifications', icon: BellIcon },
    { id: 'security', name: 'Security', icon: ShieldCheckIcon },
    { id: 'preferences', name: 'Preferences', icon: CogIcon },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-dark-text">Settings</h2>
        <p className="text-dark-text-secondary">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass-card p-4">
            <nav className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeSection === section.id
                        ? 'bg-purple-500/20 text-purple-400'
                        : 'text-dark-text-secondary hover:text-dark-text hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {section.name}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeSection === 'profile' && (
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-dark-text mb-6">Profile Information</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                    <UserCircleIcon className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex-1">
                    <button className="bg-purple-500/20 text-purple-400 px-4 py-2 rounded-lg hover:bg-purple-500/30 transition-colors">
                      Change Avatar
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-dark-text mb-2">First Name</label>
                    <input
                      type="text"
                      defaultValue="John"
                      className="w-full bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-text mb-2">Last Name</label>
                    <input
                      type="text"
                      defaultValue="Developer"
                      className="w-full bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="john@example.com"
                    className="w-full bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">Company</label>
                  <input
                    type="text"
                    defaultValue="Acme Corp"
                    className="w-full bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'api' && (
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-dark-text mb-6">API Keys</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-dark-text">Production API Key</h4>
                    <button className="text-sm text-purple-400 hover:text-purple-300">Generate New</button>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={state.user.apiKey}
                      readOnly
                      className="flex-1 bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text font-mono"
                    />
                    <button className="px-4 py-2 bg-dark-surface/50 border border-white/10 rounded-lg text-dark-text hover:bg-dark-surface/70 transition-colors">
                      Copy
                    </button>
                  </div>
                  <p className="text-xs text-dark-text-secondary mt-2">Last used: 2 minutes ago</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-dark-text">Test API Key</h4>
                    <button className="text-sm text-purple-400 hover:text-purple-300">Generate New</button>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      value="sk_test_9876543210abcdef"
                      readOnly
                      className="flex-1 bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text font-mono"
                    />
                    <button className="px-4 py-2 bg-dark-surface/50 border border-white/10 rounded-lg text-dark-text hover:bg-dark-surface/70 transition-colors">
                      Copy
                    </button>
                  </div>
                  <p className="text-xs text-dark-text-secondary mt-2">For development and testing</p>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="text-yellow-400">⚠️</div>
                    <div>
                      <h5 className="font-medium text-yellow-400">Security Notice</h5>
                      <p className="text-sm text-dark-text-secondary mt-1">
                        Keep your API keys secure. Never share them in client-side code or public repositories.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'billing' && (
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-6">Current Plan</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xl font-bold text-purple-400">Advanced Plan</h4>
                    <p className="text-dark-text-secondary">$79/month • Billed monthly</p>
                  </div>
                  <button className="px-4 py-2 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/10 transition-colors">
                    Change Plan
                  </button>
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-6">Usage This Month</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-2xl font-bold text-dark-text">2,847</div>
                    <div className="text-sm text-dark-text-secondary">Transactions</div>
                    <div className="text-xs text-green-400 mt-1">71% of limit</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-dark-text">$127k</div>
                    <div className="text-sm text-dark-text-secondary">Volume Processed</div>
                    <div className="text-xs text-blue-400 mt-1">Unlimited</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-dark-text">127</div>
                    <div className="text-sm text-dark-text-secondary">Fraud Detections</div>
                    <div className="text-xs text-purple-400 mt-1">Included</div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-6">Payment Method</h3>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">CARD</span>
                  </div>
                  <div>
                    <div className="text-dark-text">•••• •••• •••• 4242</div>
                    <div className="text-sm text-dark-text-secondary">Expires 12/26</div>
                  </div>
                  <button className="ml-auto text-purple-400 hover:text-purple-300">Update</button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-dark-text mb-6">Notification Preferences</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-dark-text mb-4">Email Notifications</h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Transaction alerts', checked: true },
                      { label: 'Fraud detection alerts', checked: true },
                      { label: 'Fee optimization reports', checked: false },
                      { label: 'Weekly usage summary', checked: true },
                      { label: 'Marketing updates', checked: false },
                    ].map((item, index) => (
                      <label key={index} className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          defaultChecked={item.checked}
                          className="w-4 h-4 text-purple-500 border-white/20 rounded focus:ring-purple-500/50 bg-dark-surface"
                        />
                        <span className="text-dark-text">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-dark-text mb-4">Push Notifications</h4>
                  <div className="space-y-3">
                    {[
                      { label: 'High-risk transactions', checked: true },
                      { label: 'API rate limit warnings', checked: true },
                      { label: 'System maintenance alerts', checked: true },
                    ].map((item, index) => (
                      <label key={index} className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          defaultChecked={item.checked}
                          className="w-4 h-4 text-purple-500 border-white/20 rounded focus:ring-purple-500/50 bg-dark-surface"
                        />
                        <span className="text-dark-text">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200">
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-6">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-dark-text">Authenticator App</h4>
                    <p className="text-sm text-dark-text-secondary">Use an authenticator app for additional security</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-green-400">Enabled</span>
                    <button className="px-3 py-1 text-sm border border-red-500/30 text-red-400 rounded hover:bg-red-500/10 transition-colors">
                      Disable
                    </button>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-dark-text mb-6">Active Sessions</h3>
                <div className="space-y-4">
                  {[
                    { device: 'MacBook Pro', location: 'San Francisco, CA', current: true },
                    { device: 'iPhone 15', location: 'San Francisco, CA', current: false },
                    { device: 'Chrome Browser', location: 'New York, NY', current: false },
                  ].map((session, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-dark-surface/30 rounded-lg">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-dark-text">{session.device}</span>
                          {session.current && (
                            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">Current</span>
                          )}
                        </div>
                        <div className="text-sm text-dark-text-secondary">{session.location}</div>
                      </div>
                      {!session.current && (
                        <button className="text-sm text-red-400 hover:text-red-300">Revoke</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'preferences' && (
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-dark-text mb-6">Application Preferences</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">Default Currency</label>
                  <select className="w-full bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-purple-500/50">
                    <option>SOL</option>
                    <option>USD</option>
                    <option>EUR</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">Timezone</label>
                  <select className="w-full bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-purple-500/50">
                    <option>UTC-8 (Pacific Time)</option>
                    <option>UTC-5 (Eastern Time)</option>
                    <option>UTC+0 (GMT)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-text mb-2">Date Format</label>
                  <select className="w-full bg-dark-surface/50 border border-white/10 rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-purple-500/50">
                    <option>MM/DD/YYYY</option>
                    <option>DD/MM/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </div>

                <div>
                  <h4 className="font-medium text-dark-text mb-4">Dashboard Preferences</h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Auto-refresh data', checked: true },
                      { label: 'Show advanced metrics', checked: false },
                      { label: 'Compact table view', checked: true },
                    ].map((item, index) => (
                      <label key={index} className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          defaultChecked={item.checked}
                          className="w-4 h-4 text-purple-500 border-white/20 rounded focus:ring-purple-500/50 bg-dark-surface"
                        />
                        <span className="text-dark-text">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200">
                    Save Preferences
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}