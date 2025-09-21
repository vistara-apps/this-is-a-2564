import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export default function LineChart({ title, data, options = {} }) {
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

  return <Line data={data} options={defaultOptions} />
}