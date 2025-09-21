import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useApp } from '../contexts/AppContext'
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Database,
  Zap
} from 'lucide-react'

export default function Settings() {
  const { state } = useApp()
  const [notifications, setNotifications] = useState({
    insights: true,
    decisions: true,
    dataSync: false
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-dark-text-primary">Settings</h1>
        <p className="text-dark-text-secondary mt-2">Manage your account and preferences</p>
      </div>

      {/* Account Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="w-5 h-5 mr-2" />
            Account Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text-primary"
                value={state.user.email}
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Subscription Plan
              </label>
              <div className="flex items-center space-x-2">
                <span className="px-3 py-2 bg-primary/20 text-primary rounded-md text-sm font-medium capitalize">
                  {state.user.subscriptionTier}
                </span>
                <Button variant="outline" size="sm">Upgrade</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bell className="w-5 h-5 mr-2" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">AI Insights</h4>
                <p className="text-sm text-dark-text-secondary">Get notified when new insights are generated</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.insights}
                  onChange={(e) => setNotifications(prev => ({ ...prev, insights: e.target.checked }))}
                />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Decision Outcomes</h4>
                <p className="text-sm text-dark-text-secondary">Reminders to update decision outcomes</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.decisions}
                  onChange={(e) => setNotifications(prev => ({ ...prev, decisions: e.target.checked }))}
                />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Data Sync</h4>
                <p className="text-sm text-dark-text-secondary">Notifications about data source sync status</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={notifications.dataSync}
                  onChange={(e) => setNotifications(prev => ({ ...prev, dataSync: e.target.checked }))}
                />
                <div className="w-11 h-6 bg-dark-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data & Privacy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Data & Privacy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Data Retention</h4>
                <p className="text-sm text-dark-text-secondary">Configure how long to keep your data</p>
              </div>
              <select className="px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text-primary text-sm">
                <option>1 year</option>
                <option>2 years</option>
                <option>5 years</option>
                <option>Forever</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Export Data</h4>
                <p className="text-sm text-dark-text-secondary">Download all your data in JSON format</p>
              </div>
              <Button variant="outline" size="sm">Export</Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Delete Account</h4>
                <p className="text-sm text-dark-text-secondary">Permanently delete your account and data</p>
              </div>
              <Button variant="outline" size="sm" className="text-red-500 border-red-500 hover:bg-red-500/10">
                Delete
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Billing */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Billing & Subscription
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Current Plan</h4>
                <p className="text-sm text-dark-text-secondary">Pro Plan - $49/month</p>
              </div>
              <Button variant="outline" size="sm">Change Plan</Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Payment Method</h4>
                <p className="text-sm text-dark-text-secondary">•••• 4242 expires 12/25</p>
              </div>
              <Button variant="outline" size="sm">Update</Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Billing History</h4>
                <p className="text-sm text-dark-text-secondary">View and download invoices</p>
              </div>
              <Button variant="outline" size="sm">View History</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* API Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Zap className="w-5 h-5 mr-2" />
            API & Integrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">API Key</h4>
                <p className="text-sm text-dark-text-secondary">For connecting external tools</p>
              </div>
              <Button variant="outline" size="sm">Generate Key</Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-dark-text-primary">Webhooks</h4>
                <p className="text-sm text-dark-text-secondary">Configure event notifications</p>
              </div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}