import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useApp } from '../contexts/AppContext'
import { generateId } from '../lib/utils'
import { 
  Plus, 
  Database, 
  CheckCircle, 
  AlertCircle, 
  ExternalLink,
  Settings
} from 'lucide-react'

const availableConnectors = [
  {
    id: 'amplitude',
    name: 'Amplitude',
    description: 'Product analytics and user behavior tracking',
    category: 'Analytics',
    logo: '📊'
  },
  {
    id: 'mixpanel',
    name: 'Mixpanel',
    description: 'Event tracking and user analytics',
    category: 'Analytics',
    logo: '📈'
  },
  {
    id: 'google_analytics',
    name: 'Google Analytics',
    description: 'Web analytics and traffic insights',
    category: 'Analytics',
    logo: '🔍'
  },
  {
    id: 'segment',
    name: 'Segment',
    description: 'Customer data infrastructure',
    category: 'Data Infrastructure',
    logo: '🔄'
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'CRM and marketing analytics',
    category: 'CRM',
    logo: '🎯'
  }
]

export default function DataSources() {
  const { state, dispatch } = useApp()
  const [showConnectModal, setShowConnectModal] = useState(false)
  const [selectedConnector, setSelectedConnector] = useState(null)
  const [connectionForm, setConnectionForm] = useState({ apiKey: '', endpoint: '' })

  const handleConnect = () => {
    if (!selectedConnector || !connectionForm.apiKey) return

    const newDataSource = {
      dataSourceId: generateId('ds'),
      userId: state.user.userId,
      type: selectedConnector.id,
      apiKey: connectionForm.apiKey.slice(0, 8) + '***',
      connectionDetails: {
        status: 'connected',
        lastSync: new Date().toISOString(),
        endpoint: connectionForm.endpoint
      }
    }

    dispatch({ type: 'ADD_DATA_SOURCE', payload: newDataSource })
    setShowConnectModal(false)
    setSelectedConnector(null)
    setConnectionForm({ apiKey: '', endpoint: '' })
  }

  const getStatusIcon = (status) => {
    if (status === 'connected') {
      return <CheckCircle className="w-5 h-5 text-green-500" />
    }
    return <AlertCircle className="w-5 h-5 text-yellow-500" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Data Sources</h1>
          <p className="text-dark-text-secondary mt-2">Connect and manage your product data sources</p>
        </div>
        <Button onClick={() => setShowConnectModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Connect Source
        </Button>
      </div>

      {/* Connected Sources */}
      <Card>
        <CardHeader>
          <CardTitle>Connected Sources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {state.dataSources.map((source) => {
              const connector = availableConnectors.find(c => c.id === source.type)
              return (
                <div key={source.dataSourceId} className="flex items-center justify-between p-4 border border-dark-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{connector?.logo}</div>
                    <div>
                      <h4 className="font-medium text-dark-text-primary">{connector?.name}</h4>
                      <p className="text-sm text-dark-text-secondary">{connector?.description}</p>
                      <p className="text-xs text-dark-text-secondary mt-1">
                        Last sync: {new Date(source.connectionDetails.lastSync).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(source.connectionDetails.status)}
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Available Connectors */}
      <Card>
        <CardHeader>
          <CardTitle>Available Connectors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableConnectors
              .filter(connector => !state.dataSources.some(ds => ds.type === connector.id))
              .map((connector) => (
                <div key={connector.id} className="p-4 border border-dark-border rounded-lg hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{connector.logo}</div>
                      <div>
                        <h4 className="font-medium text-dark-text-primary">{connector.name}</h4>
                        <p className="text-xs text-accent">{connector.category}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-dark-text-secondary" />
                  </div>
                  <p className="text-sm text-dark-text-secondary mt-2 mb-4">{connector.description}</p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => {
                      setSelectedConnector(connector)
                      setShowConnectModal(true)
                    }}
                  >
                    Connect
                  </Button>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Connection Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
              Connect {selectedConnector?.name}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  API Key
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text-primary"
                  placeholder="Enter your API key"
                  value={connectionForm.apiKey}
                  onChange={(e) => setConnectionForm(prev => ({ ...prev, apiKey: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Endpoint (Optional)
                </label>
                <input
                  type="url"
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text-primary"
                  placeholder="Custom endpoint URL"
                  value={connectionForm.endpoint}
                  onChange={(e) => setConnectionForm(prev => ({ ...prev, endpoint: e.target.value }))}
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => {
                  setShowConnectModal(false)
                  setSelectedConnector(null)
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1"
                onClick={handleConnect}
                disabled={!connectionForm.apiKey}
              >
                Connect
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}