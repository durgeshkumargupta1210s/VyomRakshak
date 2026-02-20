import { motion, AnimatePresence } from 'framer-motion';
import { X, Activity, Navigation, Gauge, Calendar, Radio, AlertTriangle } from 'lucide-react';
import { Doughnut, Line } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const SatelliteModal = ({ satellite, onClose }) => {
  if (!satellite) return null;

  const getRiskColor = (score) => {
    if (score >= 70) return { color: '#ff0055', label: 'Critical' };
    if (score >= 50) return { color: '#ffaa00', label: 'Warning' };
    if (score >= 30) return { color: '#00d9ff', label: 'Medium' };
    return { color: '#00ff88', label: 'Low' };
  };

  const riskInfo = getRiskColor(satellite.riskScore);

  // Risk meter data
  const riskMeterData = {
    labels: ['Risk Score', 'Safe Zone'],
    datasets: [
      {
        data: [satellite.riskScore, 100 - satellite.riskScore],
        backgroundColor: [riskInfo.color, 'rgba(255, 255, 255, 0.1)'],
        borderColor: [riskInfo.color, 'rgba(255, 255, 255, 0.2)'],
        borderWidth: 2,
      },
    ],
  };

  // Velocity trend data (mock historical data)
  const velocityTrendData = {
    labels: ['6h ago', '5h ago', '4h ago', '3h ago', '2h ago', '1h ago', 'Now'],
    datasets: [
      {
        label: 'Velocity (km/s)',
        data: [7.6, 7.7, 7.8, 7.75, 7.8, 7.85, satellite.velocity],
        borderColor: '#00d9ff',
        backgroundColor: 'rgba(0, 217, 255, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 7.0,
        max: 8.5,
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

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: false,
      },
    },
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="card-glass p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">{satellite.name}</h2>
              <p className="text-gray-400 text-sm">{satellite.id} • {satellite.type}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
            >
              <X size={24} className="text-gray-400" />
            </button>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2 mb-6">
            <span className={`status-badge ${
              satellite.status === 'critical' ? 'bg-space-red/20 text-space-red border border-space-red/30' :
              satellite.status === 'warning' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
              'bg-space-green/20 text-space-green border border-space-green/30'
            }`}>
              {satellite.status === 'critical' ? <AlertTriangle size={14} /> : <Activity size={14} />}
              {satellite.status.toUpperCase()}
            </span>
            <span className="text-xs text-gray-500">Last contact: {satellite.lastContact}</span>
          </div>

          {/* Risk Meter and Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Risk Meter */}
            <div className="card-glass p-4 bg-white/5">
              <h3 className="text-sm font-semibold text-gray-400 mb-3 text-center">Risk Assessment</h3>
              <div className="relative h-40 flex items-center justify-center">
                <Doughnut data={riskMeterData} options={doughnutOptions} />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold" style={{ color: riskInfo.color }}>
                    {satellite.riskScore}
                  </span>
                  <span className="text-xs text-gray-400">{riskInfo.label}</span>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="col-span-2 grid grid-cols-2 gap-4">
              <div className="card-glass p-4 bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Gauge size={18} className="text-space-blue" />
                  <span className="text-sm text-gray-400">Velocity</span>
                </div>
                <p className="text-2xl font-bold text-white">{satellite.velocity} <span className="text-sm text-gray-400">km/s</span></p>
              </div>

              <div className="card-glass p-4 bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Navigation size={18} className="text-space-cyan" />
                  <span className="text-sm text-gray-400">Altitude</span>
                </div>
                <p className="text-2xl font-bold text-white">{satellite.altitude} <span className="text-sm text-gray-400">km</span></p>
              </div>

              <div className="card-glass p-4 bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar size={18} className="text-space-green" />
                  <span className="text-sm text-gray-400">Launch Date</span>
                </div>
                <p className="text-lg font-bold text-white">{satellite.launchDate}</p>
              </div>

              <div className="card-glass p-4 bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <Radio size={18} className="text-purple-400" />
                  <span className="text-sm text-gray-400">Mass</span>
                </div>
                <p className="text-2xl font-bold text-white">{satellite.mass} <span className="text-sm text-gray-400">kg</span></p>
              </div>
            </div>
          </div>

          {/* Velocity Trend Chart */}
          <div className="card-glass p-4 bg-white/5 mb-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-3">Velocity Trend (Last 6 Hours)</h3>
            <div className="h-48">
              <Line data={velocityTrendData} options={lineOptions} />
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card-glass p-4 bg-white/5">
              <h4 className="text-sm font-semibold text-gray-400 mb-2">Position</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Latitude:</span>
                  <span className="text-white font-mono">{satellite.latitude}°</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Longitude:</span>
                  <span className="text-white font-mono">{satellite.longitude}°</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Trajectory:</span>
                  <span className="text-white">{satellite.trajectory}</span>
                </div>
              </div>
            </div>

            <div className="card-glass p-4 bg-white/5">
              <h4 className="text-sm font-semibold text-gray-400 mb-2">Operator</h4>
              <p className="text-sm text-white">{satellite.operator}</p>
              <div className="mt-3 pt-3 border-t border-white/10">
                <h4 className="text-sm font-semibold text-gray-400 mb-1">Mission Type</h4>
                <p className="text-sm text-white">{satellite.type}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SatelliteModal;
