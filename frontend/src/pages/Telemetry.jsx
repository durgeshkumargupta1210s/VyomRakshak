import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Gauge,
  Thermometer,
  Zap,
  Battery,
  Cpu,
  HardDrive,
  Radio,
  Satellite,
  TrendingUp,
  Activity,
  Clock,
  ArrowLeft
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend } from 'recharts';

const Telemetry = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const satelliteId = searchParams.get('id') || 'SAT-001';
  
  const [liveData, setLiveData] = useState({
    temperature: 42,
    power: 98,
    cpu: 45,
    ram: 62,
    bandwidth: 128,
    signalStrength: 85,
  });

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => ({
        temperature: Math.max(20, Math.min(80, prev.temperature + (Math.random() - 0.5) * 5)),
        power: Math.max(50, Math.min(100, prev.power + (Math.random() - 0.5) * 3)),
        cpu: Math.max(10, Math.min(100, prev.cpu + (Math.random() - 0.5) * 10)),
        ram: Math.max(30, Math.min(95, prev.ram + (Math.random() - 0.5) * 8)),
        bandwidth: Math.max(50, Math.min(200, prev.bandwidth + (Math.random() - 0.5) * 15)),
        signalStrength: Math.max(60, Math.min(100, prev.signalStrength + (Math.random() - 0.5) * 5)),
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Historical data
  const [history, setHistory] = useState([
    { time: '10:00', temp: 38, power: 95, cpu: 42 },
    { time: '10:05', temp: 40, power: 96, cpu: 45 },
    { time: '10:10', temp: 41, power: 94, cpu: 48 },
    { time: '10:15', temp: 39, power: 97, cpu: 43 },
    { time: '10:20', temp: 42, power: 98, cpu: 45 },
  ]);

  // System components status
  const systemComponents = [
    { name: 'Solar Panels', status: 'optimal', efficiency: 98, icon: Zap, color: 'text-space-green' },
    { name: 'Battery System', status: 'good', efficiency: 92, icon: Battery, color: 'text-space-blue' },
    { name: 'Communication', status: 'optimal', efficiency: 96, icon: Radio, color: 'text-space-cyan' },
    { name: 'Thermal Control', status: 'good', efficiency: 89, icon: Thermometer, color: 'text-yellow-400' },
    { name: 'Computing Unit', status: 'optimal', efficiency: 94, icon: Cpu, color: 'text-purple-400' },
    { name: 'Data Storage', status: 'optimal', efficiency: 97, icon: HardDrive, color: 'text-space-green' },
  ];

  const gaugeData = [
    {
      name: 'Power',
      value: liveData.power,
      fill: '#00ff88',
      maxValue: 100,
    },
  ];

  const GaugeWidget = ({ title, value, unit, icon: Icon, color, max = 100 }) => { const percentage = (value / max) * 100;
    
    return (
      <motion.div
        whileHover={{ scale: 1.03, y: -5 }}
        className={`card-glass p-5 bg-gradient-to-br from-${color}-500/10 to-transparent border-2 border-${color}-500/30`}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg bg-${color}-500/20`}>
              <Icon size={20} className={`text-${color}-400`} />
            </div>
            <span className="text-gray-400 text-sm font-semibold">{title}</span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">{value.toFixed(1)}</div>
            <div className="text-xs text-gray-500">{unit}</div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5 }}
            className={`absolute h-full bg-gradient-to-r from-${color}-500 to-${color}-400 rounded-full`}
          />
        </div>
        
        <div className="mt-2 flex justify-between text-xs text-gray-500">
          <span>0</span>
          <span>{max}</span>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/satellites')}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="text-gray-400" size={20} />
          </motion.button>
          
          <div>
            <h1 className="text-3xl font-bold text-gradient mb-1 flex items-center gap-3">
              <Satellite className="text-space-cyan" size={32} />
              {satelliteId} Telemetry
            </h1>
            <p className="text-gray-400">Real-time system monitoring and diagnostics</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-space-green animate-pulse" />
          <span className="text-sm text-gray-400 font-semibold">Live Data</span>
        </div>
      </motion.div>

      {/* Live Metrics Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <GaugeWidget
          title="Temperature"
          value={liveData.temperature}
          unit="°C"
          icon={Thermometer}
          color="red"
          max={100}
        />
        <GaugeWidget
          title="Power Level"
          value={liveData.power}
          unit="%"
          icon={Battery}
          color="green"
        />
        <GaugeWidget
          title="CPU Usage"
          value={liveData.cpu}
          unit="%"
          icon={Cpu}
          color="blue"
        />
        <GaugeWidget
          title="Memory Usage"
          value={liveData.ram}
          unit="%"
          icon={HardDrive}
          color="cyan"
        />
        <GaugeWidget
          title="Bandwidth"
          value={liveData.bandwidth}
          unit="Mbps"
          icon={Activity}
          color="purple"
          max={200}
        />
        <GaugeWidget
          title="Signal Strength"
          value={liveData.signalStrength}
          unit="dBm"
          icon={Radio}
          color="yellow"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Historical Temperature */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="card-glass p-6"
        >
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <TrendingUp className="text-space-red" size={20} />
            Temperature Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00d9ff40',
                  borderRadius: '8px',
                }}
              />
              <Area
                type="monotone"
                dataKey="temp"
                stroke="#ff0055"
                fill="#ff0055"
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Historical Power & CPU */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="card-glass p-6"
        >
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <Activity className="text-space-blue" size={20} />
            Power & CPU Usage
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00d9ff40',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="power"
                stroke="#00ff88"
                strokeWidth={2}
                dot={{ fill: '#00ff88', r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="cpu"
                stroke="#00d9ff"
                strokeWidth={2}
                dot={{ fill: '#00d9ff', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* System Components */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card-glass p-6"
      >
        <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <Gauge className="text-space-cyan" size={20} />
          System Components Status
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {systemComponents.map((component, index) => {
            const Icon = component.icon;
            return (
              <motion.div
                key={component.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Icon size={20} className={component.color} />
                    <span className="text-white font-semibold text-sm">{component.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    component.status === 'optimal'
                      ? 'bg-space-green/20 text-space-green'
                      : 'bg-space-blue/20 text-space-blue'
                  }`}>
                    {component.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Efficiency</span>
                    <span className="text-white font-bold">{component.efficiency}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${component.efficiency}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
                      className={`h-full ${component.color.replace('text-', 'bg-')}`}
                      style={{ backgroundColor: component.color.includes('green') ? '#00ff88' : undefined }}
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default Telemetry;
