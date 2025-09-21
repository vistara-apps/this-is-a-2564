import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  BarChart3, 
  Database, 
  Brain, 
  Target, 
  Settings, 
  Menu,
  X,
  Bell,
  User
} from 'lucide-react'
import { useApp } from '../../contexts/AppContext'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  { name: 'Data Sources', href: '/data-sources', icon: Database },
  { name: 'Decision Models', href: '/decision-models', icon: Brain },
  { name: 'Outcome Tracking', href: '/outcome-tracking', icon: Target },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { state } = useApp()

  return (
    <div className="flex h-screen">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-gray-900/80" onClick={() => setSidebarOpen(false)} />
        <div className="fixed inset-y-0 left-0 w-64 bg-dark-surface border-r border-dark-border">
          <div className="flex items-center justify-between h-16 px-4">
            <h1 className="text-xl font-bold text-dark-text-primary">DeciSmart</h1>
            <button onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6 text-dark-text-secondary" />
            </button>
          </div>
          <nav className="mt-8">
            <SidebarNavigation />
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex flex-col flex-grow bg-dark-surface border-r border-dark-border">
          <div className="flex items-center h-16 px-4">
            <h1 className="text-xl font-bold text-dark-text-primary">DeciSmart</h1>
          </div>
          <nav className="mt-8 flex-1">
            <SidebarNavigation />
          </nav>
          <div className="p-4 border-t border-dark-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-dark-text-primary">{state.user.email}</p>
                <p className="text-xs text-dark-text-secondary capitalize">{state.user.subscriptionTier} Plan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 lg:pl-64">
        {/* Top navigation */}
        <header className="bg-dark-surface border-b border-dark-border h-16 flex items-center justify-between px-4">
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6 text-dark-text-secondary" />
          </button>
          
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-dark-text-secondary hover:text-dark-text-primary">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )

  function SidebarNavigation() {
    return (
      <div className="space-y-1 px-3">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-dark-text-secondary hover:text-dark-text-primary hover:bg-dark-border'
              }`}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </div>
    )
  }
}