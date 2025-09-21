import React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

const metricVariants = cva(
  'p-4 rounded-lg bg-dark-surface border border-dark-border',
  {
    variants: {
      size: {
        small: 'p-3',
        large: 'p-6'
      }
    },
    defaultVariants: {
      size: 'small'
    }
  }
)

export default function MetricDisplay({ 
  title, 
  value, 
  change, 
  changeType = 'neutral', 
  size = 'small',
  className 
}) {
  const getTrendIcon = () => {
    if (changeType === 'positive') return <TrendingUp className="w-4 h-4 text-green-400" />
    if (changeType === 'negative') return <TrendingDown className="w-4 h-4 text-red-400" />
    return null
  }

  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-green-400'
    if (changeType === 'negative') return 'text-red-400'
    return 'text-dark-text-secondary'
  }

  return (
    <div className={cn(metricVariants({ size }), className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-dark-text-secondary">{title}</h4>
        {getTrendIcon()}
      </div>
      <div className="mt-2">
        <p className={`text-2xl font-bold text-dark-text-primary ${size === 'large' ? 'text-3xl' : ''}`}>
          {value}
        </p>
        {change && (
          <p className={`text-sm mt-1 ${getChangeColor()}`}>
            {change}
          </p>
        )}
      </div>
    </div>
  )
}