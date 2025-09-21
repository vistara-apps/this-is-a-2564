import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import MetricDisplay from '../components/dashboard/MetricDisplay'
import LineChart from '../components/charts/LineChart'
import BarChart from '../components/charts/BarChart'
import PieChart from '../components/charts/PieChart'
import { useApp } from '../contexts/AppContext'
import { Plus, AlertTriangle, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const { state } = useApp()

  // Mock data for charts
  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Daily Active Users',
        data: [12000, 13500, 14200, 13800, 15100, 16400],
        borderColor: 'hsl(220, 98%, 50%)',
        backgroundColor: 'hsla(220, 98%, 50%, 0.1)',
        tension: 0.4,
      },
      {
        label: 'New Signups',
        data: [800, 950, 1100, 980, 1200, 1350],
        borderColor: 'hsl(260, 98%, 60%)',
        backgroundColor: 'hsla(260, 98%, 60%, 0.1)',
        tension: 0.4,
      }
    ],
  }

  const featureAdoptionData = {
    labels: ['Search', 'Filters', 'Export', 'Sharing', 'Analytics'],
    datasets: [
      {
        label: 'Usage %',
        data: [85, 65, 45, 70, 55],
        backgroundColor: [
          'hsl(220, 98%, 50%)',
          'hsl(260, 98%, 60%)',
          'hsl(120, 50%, 50%)',
          'hsl(30, 100%, 50%)',
          'hsl(350, 100%, 60%)'
        ],
      }
    ],
  }

  const userSegmentsData = {
    labels: ['Free', 'Pro', 'Enterprise'],
    datasets: [
      {
        data: [60, 30, 10],
        backgroundColor: [
          'hsl(220, 98%, 50%)',
          'hsl(260, 98%, 60%)',
          'hsl(120, 50%, 50%)'
        ],
      }
    ],
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-dark-text-primary">Product Overview</h1>
          <p className="text-dark-text-secondary mt-2">Monitor your product metrics and insights</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Widget
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricDisplay
          title="Daily Active Users"
          value="16,420"
          change="+8.2% from last week"
          changeType="positive"
        />
        <MetricDisplay
          title="Conversion Rate"
          value="3.4%"
          change="-0.3% from last week"
          changeType="negative"
        />
        <MetricDisplay
          title="Feature Adoption"
          value="68%"
          change="+12% from last month"
          changeType="positive"
        />
        <MetricDisplay
          title="Churn Rate"
          value="2.1%"
          change="+0.5% from last month"
          changeType="negative"
        />
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-accent" />
            AI-Generated Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {state.insights.map((insight) => (
              <div
                key={insight.id}
                className={`p-4 rounded-lg border-l-4 ${
                  insight.severity === 'high'
                    ? 'bg-red-900/20 border-red-500'
                    : 'bg-yellow-900/20 border-yellow-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-dark-text-primary">{insight.title}</h4>
                    <p className="text-sm text-dark-text-secondary mt-1">{insight.description}</p>
                    <p className="text-xs text-dark-text-secondary mt-2">
                      Source: {insight.dataSource} • {new Date(insight.generatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <AlertTriangle className={`w-5 h-5 ${
                    insight.severity === 'high' ? 'text-red-500' : 'text-yellow-500'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Growth Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <LineChart data={userGrowthData} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Feature Adoption Rates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <BarChart data={featureAdoptionData} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Segments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <PieChart data={userSegmentsData} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-dark-text-primary">New data source connected</p>
                  <p className="text-xs text-dark-text-secondary">Amplitude integration active</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-dark-text-primary">Decision model updated</p>
                  <p className="text-xs text-dark-text-secondary">Feature prioritization framework</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-dark-text-primary">Insight generated</p>
                  <p className="text-xs text-dark-text-secondary">User engagement analysis</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}