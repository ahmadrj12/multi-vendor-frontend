import React, { useState, useEffect, useRef } from 'react'
import { Chart } from 'chart.js/auto'
import { useTheme } from '../../context/ThemeContext'
import { chartData } from '../../data/products'

const BookingChart = () => {
  const [currentChart, setCurrentChart] = useState('monthly')
  const chartRef = useRef(null)
  const chartInstance = useRef(null)
  const { darkMode } = useTheme()
  
  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy()
    }
    
    const ctx = chartRef.current.getContext('2d')
    const data = chartData[currentChart]
    const textColor = darkMode ? '#FFFFFF' : '#1f1f1f'
    const gridColor = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
    
    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: [
          {
            label: 'Bookings',
            data: data.bookings,
            borderColor: '#D4AF37',
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
            tension: 0.4,
            fill: true,
            yAxisID: 'y'
          },
          {
            label: 'Revenue ($)',
            data: data.revenue,
            borderColor: '#2196F3',
            backgroundColor: 'rgba(33, 150, 243, 0.1)',
            tension: 0.4,
            fill: true,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            labels: { color: textColor }
          }
        },
        scales: {
          x: {
            grid: { color: gridColor },
            ticks: { color: textColor }
          },
          y: {
            type: 'linear',
            position: 'left',
            grid: { color: gridColor },
            ticks: { color: textColor }
          },
          y1: {
            type: 'linear',
            position: 'right',
            grid: { drawOnChartArea: false, color: gridColor },
            ticks: {
              color: textColor,
              callback: (value) => '$' + value
            }
          }
        }
      }
    })
    
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy()
      }
    }
  }, [currentChart, darkMode])
  
  return (
    <div className="bg-aura-surface-dark border border-aura-border-dark p-8 mb-8">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-5">
        <h2 className="font-playfair text-3xl">Booking Trends</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentChart('monthly')}
            className={`px-5 py-2 border text-sm uppercase tracking-[1px] transition-all ${
              currentChart === 'monthly'
                ? 'bg-aura-accent text-aura-bg-dark border-aura-accent'
                : 'border-aura-border-dark text-aura-text-dim-dark hover:border-aura-accent'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setCurrentChart('yearly')}
            className={`px-5 py-2 border text-sm uppercase tracking-[1px] transition-all ${
              currentChart === 'yearly'
                ? 'bg-aura-accent text-aura-bg-dark border-aura-accent'
                : 'border-aura-border-dark text-aura-text-dim-dark hover:border-aura-accent'
            }`}
          >
            Yearly
          </button>
        </div>
      </div>
      <div className="h-[300px]">
        <canvas ref={chartRef}></canvas>
      </div>
    </div>
  )
}

export default BookingChart