import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

export default function BarChart({ title, data, options = {} }) {
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'hsl(220, 15%, 65%)',
          font: {
            size: 12
          }
        }
      },
      title: {
        display: !!title,
        text: title,
        color: 'hsl(220, 15%, 90%)',
        font: {
          size: 16,
          weight: 'bold'
        }
      },
    },
    scales: {
      x: {
        grid: {
          color: 'hsl(220, 15%, 20%)',
        },
        ticks: {
          color: 'hsl(220, 15%, 65%)',
        }
      },
      y: {
        grid: {
          color: 'hsl(220, 15%, 20%)',
        },
        ticks: {
          color: 'hsl(220, 15%, 65%)',
        }
      }
    },
    ...options
  }

  return <Bar data={data} options={defaultOptions} />
}