import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useApp } from '../contexts/AppContext'
import { generateId, formatDate } from '../lib/utils'
import BarChart from '../components/charts/BarChart'
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle, 
  AlertTriangle,
  Target
} from 'lucide-react'

export default function OutcomeTracking() {
  const { state, dispatch } = useApp()
  const [showUpdateModal, setShowUpdateModal] = useState(false)
  const [selectedLog, setSelectedLog] = useState(null)
  const [actualOutcome, setActualOutcome] = useState({ impact: '', actualConfidence: '' })

  const handleUpdateOutcome = () => {
    if (!selectedLog || !actualOutcome.impact) return

    const updatedLog = {
      ...selectedLog,
      actualOutcome: {
        impact: actualOutcome.impact,
        actualConfidence: parseInt(actualOutcome.actualConfidence) || 0
      }
    }

    // In a real app, you'd update the existing log
    dispatch({ type: 'ADD_DECISION_LOG', payload: updatedLog })
    setShowUpdateModal(false)
    setSelectedLog(null)
    setActualOutcome({ impact: '', actualConfidence: '' })
  }

  // Mock data for prediction accuracy chart
  const accuracyData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Prediction Accuracy %',
        data: [65, 72, 78, 75, 82, 85],
        backgroundColor: 'hsl(220, 98%, 50%)',
      }
    ],
  }

  const getImpactIcon = (predicted, actual) => {
    if (!actual) return <AlertTriangle className="w-5 h-5 text-yellow-500" />
    if (predicted === actual) return <CheckCircle className="w-5 h-5 text-green-500" />
    return <TrendingDown className="w-5 h-5 text-red-500" />
  }

  const calculateAccuracy = (predicted, actual) => {
    if (!actual) return 'Pending'
    const diff = Math.abs(predicted.confidence - actual.actualConfidence)
    const accuracy = Math.max(0, 100 - (diff * 2)) // Simple accuracy calculation
    return `${accuracy.toFixed(0)}%`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Outcome Tracking</h1>
          <p className="text-dark-text-secondary mt-2">Monitor and validate your decision outcomes</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Log New Decision
        </Button>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent size="sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-dark-text-secondary">Total Decisions</p>
                <p className="text-2xl font-bold text-dark-text-primary">{state.decisionLogs.length}</p>
              </div>
              <Target className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent size="sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-dark-text-secondary">Avg Accuracy</p>
                <p className="text-2xl font-bold text-dark-text-primary">78%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent size="sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-dark-text-secondary">Successful Outcomes</p>
                <p className="text-2xl font-bold text-dark-text-primary">85%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Prediction Accuracy Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Prediction Accuracy Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <BarChart data={accuracyData} />
          </div>
        </CardContent>
      </Card>

      {/* Decision Logs */}
      <Card>
        <CardHeader>
          <CardTitle>Decision History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {state.decisionLogs.map((log) => {
              const model = state.decisionModels.find(m => m.modelId === log.modelId)
              return (
                <div key={log.logId} className="p-4 border border-dark-border rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-medium text-dark-text-primary">{log.decisionDetails.feature}</h4>
                        {getImpactIcon(log.predictedOutcome, log.actualOutcome)}
                      </div>
                      <p className="text-sm text-dark-text-secondary mb-2">
                        Model: {model?.name} • Decision: {log.decisionDetails.decision}
                      </p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-medium text-dark-text-primary">Predicted</p>
                          <p className="text-dark-text-secondary">
                            Impact: {log.predictedOutcome.impact} • Confidence: {log.predictedOutcome.confidence}%
                          </p>
                        </div>
                        <div>
                          <p className="font-medium text-dark-text-primary">Actual</p>
                          <p className="text-dark-text-secondary">
                            {log.actualOutcome ? (
                              `Impact: ${log.actualOutcome.impact} • Confidence: ${log.actualOutcome.actualConfidence}%`
                            ) : (
                              'Not yet measured'
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-xs text-dark-text-secondary">
                          {formatDate(log.decisionTimestamp)}
                        </p>
                        <p className="text-xs font-medium text-primary">
                          Accuracy: {calculateAccuracy(log.predictedOutcome, log.actualOutcome)}
                        </p>
                      </div>
                    </div>
                    <div className="ml-4">
                      {!log.actualOutcome && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setSelectedLog(log)
                            setShowUpdateModal(true)
                          }}
                        >
                          Update Outcome
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Update Outcome Modal */}
      {showUpdateModal && selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-dark-surface border border-dark-border rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-dark-text-primary mb-4">
              Update Outcome: {selectedLog.decisionDetails.feature}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Actual Impact
                </label>
                <select
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text-primary"
                  value={actualOutcome.impact}
                  onChange={(e) => setActualOutcome(prev => ({ ...prev, impact: e.target.value }))}
                >
                  <option value="">Select impact level</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Confidence Level (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text-primary"
                  placeholder="Enter confidence percentage"
                  value={actualOutcome.actualConfidence}
                  onChange={(e) => setActualOutcome(prev => ({ ...prev, actualConfidence: e.target.value }))}
                />
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => {
                  setShowUpdateModal(false)
                  setSelectedLog(null)
                  setActualOutcome({ impact: '', actualConfidence: '' })
                }}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1"
                onClick={handleUpdateOutcome}
                disabled={!actualOutcome.impact}
              >
                Update
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}