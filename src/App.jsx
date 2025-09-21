import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import AppShell from './components/layout/AppShell'
import Dashboard from './pages/Dashboard'
import DataSources from './pages/DataSources'
import DecisionModels from './pages/DecisionModels'
import OutcomeTracking from './pages/OutcomeTracking'
import Settings from './pages/Settings'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-dark-bg text-dark-text-primary">
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/data-sources" element={<DataSources />} />
            <Route path="/decision-models" element={<DecisionModels />} />
            <Route path="/outcome-tracking" element={<OutcomeTracking />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App