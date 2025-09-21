import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

// Initial state
const initialState = {
  user: {
    userId: 'user_123',
    email: 'pm@company.com',
    subscriptionTier: 'pro',
    createdAt: new Date().toISOString()
  },
  dataSources: [
    {
      dataSourceId: 'ds_1',
      userId: 'user_123',
      type: 'amplitude',
      apiKey: 'amp_***',
      connectionDetails: { status: 'connected', lastSync: new Date().toISOString() }
    },
    {
      dataSourceId: 'ds_2',
      userId: 'user_123',
      type: 'mixpanel',
      apiKey: 'mix_***',
      connectionDetails: { status: 'connected', lastSync: new Date().toISOString() }
    }
  ],
  dashboards: [
    {
      dashboardId: 'dash_1',
      userId: 'user_123',
      name: 'Product Overview',
      layoutConfig: { layout: 'grid', columns: 3 }
    }
  ],
  widgets: [
    {
      widgetId: 'widget_1',
      dashboardId: 'dash_1',
      type: 'line-chart',
      config: { title: 'User Growth', timeframe: '30d' },
      metrics: ['daily_active_users', 'new_signups']
    },
    {
      widgetId: 'widget_2',
      dashboardId: 'dash_1',
      type: 'bar-chart',
      config: { title: 'Feature Adoption', timeframe: '7d' },
      metrics: ['feature_usage']
    },
    {
      widgetId: 'widget_3',
      dashboardId: 'dash_1',
      type: 'pie-chart',
      config: { title: 'User Segments', timeframe: '30d' },
      metrics: ['user_segments']
    }
  ],
  decisionModels: [
    {
      modelId: 'model_1',
      userId: 'user_123',
      name: 'Feature Prioritization Framework',
      problemType: 'feature_prioritization',
      frameworkConfig: { factors: ['impact', 'effort', 'confidence'] },
      trainedOnDataTimestamp: new Date().toISOString()
    }
  ],
  decisionLogs: [
    {
      logId: 'log_1',
      userId: 'user_123',
      modelId: 'model_1',
      decisionTimestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      predictedOutcome: { impact: 'high', confidence: 85 },
      actualOutcome: { impact: 'medium', actualConfidence: 75 },
      decisionDetails: { feature: 'Advanced Search', decision: 'implement' }
    }
  ],
  insights: [
    {
      id: 'insight_1',
      type: 'trend',
      title: 'User Engagement Declining',
      description: 'Daily active users dropped 12% in the last week',
      severity: 'high',
      generatedAt: new Date().toISOString(),
      dataSource: 'amplitude'
    },
    {
      id: 'insight_2',
      type: 'anomaly',
      title: 'Feature X Usage Spike',
      description: 'Feature X usage increased 45% after UI update',
      severity: 'medium',
      generatedAt: new Date().toISOString(),
      dataSource: 'mixpanel'
    }
  ]
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_DATA_SOURCE':
      return {
        ...state,
        dataSources: [...state.dataSources, action.payload]
      }
    case 'UPDATE_DASHBOARD':
      return {
        ...state,
        dashboards: state.dashboards.map(dashboard =>
          dashboard.dashboardId === action.payload.dashboardId
            ? { ...dashboard, ...action.payload }
            : dashboard
        )
      }
    case 'ADD_WIDGET':
      return {
        ...state,
        widgets: [...state.widgets, action.payload]
      }
    case 'ADD_DECISION_MODEL':
      return {
        ...state,
        decisionModels: [...state.decisionModels, action.payload]
      }
    case 'ADD_DECISION_LOG':
      return {
        ...state,
        decisionLogs: [...state.decisionLogs, action.payload]
      }
    case 'ADD_INSIGHT':
      return {
        ...state,
        insights: [...state.insights, action.payload]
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
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}