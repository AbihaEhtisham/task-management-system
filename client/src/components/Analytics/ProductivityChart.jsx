import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { useApp } from '../../context/AppContext';
import './ProductivityChart.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ProductivityChart = () => {
  const { tasks } = useApp();
  
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
    }
    return days;
  };
  
  const getTasksPerDay = () => {
    const tasksPerDay = new Array(7).fill(0);
    
    tasks.forEach(task => {
      if (task.completed && task.completedAt) {
        const taskDate = new Date(task.completedAt);
        const today = new Date();
        const diffDays = Math.floor((today - taskDate) / (1000 * 60 * 60 * 24));
        
        if (diffDays >= 0 && diffDays < 7) {
          tasksPerDay[6 - diffDays]++;
        }
      }
    });
    
    return tasksPerDay;
  };
  
  const data = {
    labels: getLast7Days(),
    datasets: [
      {
        label: 'Tasks Completed',
        data: getTasksPerDay(),
        backgroundColor: 'rgba(102, 126, 234, 0.5)',
        borderColor: 'rgb(102, 126, 234)',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };
  
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#fff',
          font: { family: 'Press Start 2P', size: 10 }
        }
      },
      title: {
        display: true,
        text: 'Weekly Productivity',
        color: '#fbbf24',
        font: { family: 'Press Start 2P', size: 12 }
      },
    },
    scales: {
      y: {
        ticks: { color: '#fff', stepSize: 1 },
        grid: { color: 'rgba(255,255,255,0.1)' }
      },
      x: {
        ticks: { color: '#fff' },
        grid: { color: 'rgba(255,255,255,0.1)' }
      }
    }
  };
  
  return (
    <div className="productivity-chart">
      <Bar data={data} options={options} />
    </div>
  );
};

export default ProductivityChart;