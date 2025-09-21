import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useApp } from '../contexts/AppContext'
import { generateId } from '../lib/utils'
import { 
  Plus, 
  Brain, 
  Play, 
  Settings,
  CheckCircle,
  Clock,
  Target,
  Zap
} from 'lucide-react'

const modelTemplates = [
  {
    id: 'feature_prioritization',
    name: 'Feature Prioritization',
    description: 'Prioritize features based on impact, effort, and strategic alignment',
    factors: ['User Impact', 'Development Effort', 'Business Value', 'Technical Feasibility'],
    icon: Target
  },
  {
    id: 'pricing_strategy',
    name: 'Pricing Strategy',
    description: 'Optimize pricing based on market data and user behavior',
    factors: ['Market Position', 'User Willingness to Pay', 'Competition', 'Value Delivered'],
    icon: Zap
  },
  {
    id: 'go_to_market',
    name: 'Go-to-Market Planning',
    description: 'Plan product launches and market entry strategies',
    factors: ['Market Readiness', 'Product Maturity', 'Competitive Landscape', 'Resource Availability'],
    icon: CheckCircle
  }
]

export default function DecisionModels() {
  const { state, dispatch } = useApp()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [modelName, setModelName] = useState('')
  const [isRunning, setIsRunning] = useState(false)

  const handleCreateModel = () => {
    if (!selectedTemplate || !modelName) return

    const newModel = {
      modelId: generateId('model'),
      userId: state.user.userId,
      name: modelName,
      problemType: selectedTemplate.id,
      frameworkConfig: { 
        factors: selectedTemplate.factors,
        weights: selectedTemplate.factors.reduce((acc, factor) => ({ ...acc, [factor]: 0.25 }), {})
      },
      trainedOnDataTimestamp: new Date().toISOString()
    }

    dispatch({ type: 'ADD_DECISION_MODEL', payload: newModel })
    setShowCreateModal(false)
    setSelectedTemplate(null)
    setModelName('')
  }

  const handleRunModel = async (model) => {
    setIsRunning(true)
    
    // Simulate AI processing
    setTimeout(() => {
      const recommendation = {
        decision: 'Implement Feature A first',
        confidence: 87,
        reasoning: 'Based on user impact score (9.2) and development effort (6.1), Feature A provides the best ROI.',
        alternatives: ['Feature B (confidence: 72%)', 'Feature C (confidence: 65%)']
      }
      
      // Here you would typically call your AI service
      console.log('Model recommendation:', recommendation)
      setIsRunning(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Decision Models</h1>
          <p className="text-dark-text-secondary mt-2">Build and apply AI-powered decision frameworks</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Model
        </Button>
      </div>

      {/* Existing Models */}
      <Card>
        <CardHeader>
          <CardTitle>Your Decision Models</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {state.decisionModels.map((model) => {
              const template = modelTemplates.find(t => t.id === model.problemType)
              const Icon = template?.icon || Brain
              
              return (
                <div key={model.modelId} className="flex items-center justify-between p-4 border border-dark-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon className="w-8 h-8 text-primary" />
                    <div>
                      <h4 className="font-medium text-dark-text-primary">{model.name}</h4>
                      <p className="text-sm text-dark-text-secondary">{template?.description}</p>
                      <p className="text-xs text-dark-text-secondary mt-1">
                        Last trained: {new Date(model.trainedOnDataTimestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleRunModel(model)}
                      disabled={isRunning}
                    >
                      <Play className="w-4 h-4 mr-1" />
                      {isRunning ? 'Running...' : 'Run'}
                    </Button>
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

      {/* Model Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Model Templates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modelTemplates.map((template) => {
              const Icon = template.icon
              return (
                <div key={template.id} className="p-4 border border-dark-border rounded-lg hover:border-primary/50 transition-colors">
                  <div className="flex items-center space-x-3 mb-3">
                    <Icon className="w-6 h-6 text-primary" />
                    <h4 className="font-medium text-dark-text-primary">{template.name}</h4>
                  </div>
                  <p className="text-sm text-dark-text-secondary mb-4">{template.description}</p>
                  <div className="mb-4">
                    <p className="text-xs font-medium text-dark-text-secondary mb-2">Key Factors:</p>
                    <div className="flex flex-wrap gap-1">
                      {template.factors.map((factor) => (
                        <span key={factor} className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">
                          {factor}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => {
                      setSelectedTemplate(template)
                      setShowCreateModal(true)
                    }}
                  >
                    Use Template
                  </Button>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Decisions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Decisions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {state.decisionLogs.map((log) => (
              <div key={log.logId} className="flex items-center justify-between p-4 border border-dark-border rounded-lg">
                <div>
                  <h4 className="font-medium text-dark-text-primary">{log.decisionDetails.feature}</h4>
                  <p className="text-sm text-dark-text-secondary">
                    Decision: {log.decisionDetails.decision} • Confidence: {log.predictedOutcome.confidence}%
                  </p>
                  <p className="text-xs text-dark-text-secondary">
                    {new Date(log.decisionTimestamp).toLocaleDateString()}
                  </p>
                </div>
                <Clock className="w-5 h-5 text-dark-text-secondary" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create Model Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
              Create Decision Model
            </h3>
            {selectedTemplate && (
              <div className="mb-4 p-3 bg-primary/10 border border-primary/30 rounded-lg">
                <p className="text-sm font-medium text-primary">{selectedTemplate.name}</p>
                <p className="text-xs text-dark-text-secondary">{selectedTemplate.description}</p>
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Model Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text-primary"
                  placeholder="Enter model name"
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => {
                  setShowCreateModal(false)
                  setSelectedTemplate(null)
                  setModelName('')
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1"
                onClick={handleCreateModel}
                disabled={!modelName}
              >
                Create Model
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}