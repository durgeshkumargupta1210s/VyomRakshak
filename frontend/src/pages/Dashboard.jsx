import { motion } from 'framer-motion';
import { Satellite, Activity, AlertTriangle, TrendingUp } from 'lucide-react';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import EarthScene from '../components/EarthScene';
import StatCard from '../components/StatCard';
import AlertItem from '../components/AlertItem';
import { satellites } from '../data/dummySatellites';
import { alerts, getActiveAlerts, getCriticalAlerts } from '../data/dummyAlerts';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = () => {
  const activeAlerts = getActiveAlerts();
  const criticalAlerts = getCriticalAlerts();
  const criticalSatellites = satellites.filter(s => s.status === 'critical');
  
  const handleSatelliteClick = (satellite) => {
    console.log('Satellite clicked:', satellite);
    // You can add modal or navigation logic here
  };

  // Risk Distribution Chart Data
  const riskData = {
    labels: ['Low Risk', 'Medium Risk', 'High Risk', 'Critical'],
    datasets: [
      {
        label: 'Satellites by Risk',
        data: [
          satellites.filter(s => s.riskScore < 30).length,
          satellites.filter(s => s.riskScore >= 30 && s.riskScore < 50).length,
          satellites.filter(s => s.riskScore >= 50 && s.riskScore < 70).length,
          satellites.filter(s => s.riskScore >= 70).length,
        ],
        backgroundColor: [
          'rgba(0, 255, 136, 0.6)',
          'rgba(0, 217, 255, 0.6)',
          'rgba(255, 170, 0, 0.6)',
          'rgba(255, 0, 85, 0.6)',
        ],
        borderColor: [
          'rgba(0, 255, 136, 1)',
          'rgba(0, 217, 255, 1)',
          'rgba(255, 170, 0, 1)',
          'rgba(255, 0, 85, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#fff',
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  // Velocity distribution chart
  const velocityData = {
    labels: satellites.slice(0, 5).map(s => s.name),
    datasets: [
      {
        label: 'Velocity (km/s)',
        data: satellites.slice(0, 5).map(s => s.velocity),
        backgroundColor: 'rgba(0, 217, 255, 0.6)',
        borderColor: 'rgba(0, 217, 255, 1)',
        borderWidth: 2,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: '#fff',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#fff',
          font: {
            size: 10,
          },
        },
      },
    },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gradient mb-2">Mission Control Dashboard</h1>
        <p className="text-gray-400">Real-time orbital monitoring and threat assessment</p>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Satellite}
          title="Total Satellites"
          value={satellites.length}
          subtitle="Currently tracked"
          color="blue"
          delay={0.1}
        />
        <StatCard
          icon={Activity}
          title="Active Alerts"
          value={activeAlerts.length}
          subtitle="Requires attention"
          color="yellow"
          delay={0.2}
        />
        <StatCard
          icon={AlertTriangle}
          title="Critical Threats"
          value={criticalAlerts.length}
          subtitle="Immediate action needed"
          color="red"
          delay={0.3}
        />
        <StatCard
          icon={TrendingUp}
          title="System Status"
          value="98.5%"
          subtitle="Operational efficiency"
          color="green"
          delay={0.4}
        />
      </div>

      {/* 3D Earth Visualization */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="card-glass p-6"
      >
        <div className="mb-4">
          <h2 className="text-xl font-bold text-white mb-1">Orbital View</h2>
          <p className="text-sm text-gray-400">Interactive 3D satellite tracking</p>
        </div>
        <EarthScene satellites={satellites} onSatelliteClick={handleSatelliteClick} />
        
        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 justify-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-space-blue shadow-neon-blue"></div>
            <span className="text-gray-400">Operational</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-yellow-500/50"></div>
            <span className="text-gray-400">Warning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-space-red shadow-neon-red animate-pulse"></div>
            <span className="text-gray-400">Critical</span>
          </div>
        </div>
      </motion.div>

      {/* Charts and Alerts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Distribution Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="card-glass p-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">Risk Distribution</h2>
          <div className="h-64">
            <Doughnut data={riskData} options={chartOptions} />
          </div>
        </motion.div>

        {/* Velocity Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="card-glass p-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">Satellite Velocity</h2>
          <div className="h-64">
            <Bar data={velocityData} options={barOptions} />
          </div>
        </motion.div>
      </div>

      {/* Recent Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="card-glass p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Recent Alerts</h2>
            <p className="text-sm text-gray-400">Latest system notifications</p>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-space-red/20 text-space-red border border-space-red/30 font-semibold">
            {activeAlerts.length} Active
          </span>
        </div>
        
        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
          {alerts.slice(0, 6).map((alert, index) => (
            <AlertItem key={alert.id} alert={alert} delay={0.1 * index} />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
