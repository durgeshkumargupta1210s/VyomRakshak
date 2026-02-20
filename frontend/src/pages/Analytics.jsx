import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, TrendingDown, Activity, Zap, AlertTriangle, CheckCircle2, Satellite, Clock } from 'lucide-react';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');

  // Performance data over time
  const performanceData = [
    { date: 'Mon', uptime: 99.8, alerts: 3, operations: 145 },
    { date: 'Tue', uptime: 99.9, alerts: 2, operations: 167 },
    { date: 'Wed', uptime: 98.5, alerts: 8, operations: 134 },
    { date: 'Thu', uptime: 99.7, alerts: 4, operations: 189 },
    { date: 'Fri', uptime: 100, alerts: 1, operations: 201 },
    { date: 'Sat', uptime: 99.6, alerts: 5, operations: 178 },
    { date: 'Sun', uptime: 99.9, alerts: 2, operations: 156 },
  ];

  // Satellite health distribution
  const healthData = [
    { name: 'Excellent', value: 35, color: '#00ff88' },
    { name: 'Good', value: 45, color: '#00d9ff' },
    { name: 'Fair', value: 15, color: '#ffaa00' },
    { name: 'Poor', value: 5, color: '#ff0055' },
  ];

  // Fleet metrics by satellite
  const fleetMetrics = [
    { name: 'SAT-001', reliability: 98, efficiency: 95, performance: 97 },
    { name: 'SAT-002', reliability: 92, efficiency: 88, performance: 90 },
    { name: 'SAT-003', reliability: 96, efficiency: 94, performance: 95 },
    { name: 'SAT-004', reliability: 85, efficiency: 82, performance: 84 },
    { name: 'SAT-005', reliability: 94, efficiency: 91, performance: 93 },
    { name: 'SAT-006', reliability: 99, efficiency: 97, performance: 98 },
  ];

  // Alert trends
  const alertTrends = [
    { month: 'Jan', critical: 5, high: 12, medium: 18, low: 8 },
    { month: 'Feb', critical: 3, high: 15, medium: 22, low: 10 },
    { month: 'Mar', critical: 7, high: 10, medium: 20, low: 12 },
    { month: 'Apr', critical: 4, high: 14, medium: 16, low: 9 },
    { month: 'May', critical: 2, high: 8, medium: 25, low: 15 },
    { month: 'Jun', critical: 6, high: 11, medium: 19, low: 11 },
  ];

  // Resource utilization
  const resourceData = [
    { name: '00:00', cpu: 45, memory: 62, bandwidth: 38 },
    { name: '04:00', cpu: 52, memory: 58, bandwidth: 42 },
    { name: '08:00', cpu: 78, memory: 72, bandwidth: 68 },
    { name: '12:00', cpu: 85, memory: 81, bandwidth: 75 },
    { name: '16:00', cpu: 72, memory: 68, bandwidth: 62 },
    { name: '20:00', cpu: 58, memory: 64, bandwidth: 55 },
  ];

  // KPI Cards
  const kpis = [
    {
      title: 'Fleet Uptime',
      value: '99.7%',
      change: '+0.3%',
      trend: 'up',
      icon: CheckCircle2,
      color: 'green',
    },
    {
      title: 'Avg Response Time',
      value: '1.2ms',
      change: '-0.4ms',
      trend: 'up',
      icon: Zap,
      color: 'blue',
    },
    {
      title: 'Active Alerts',
      value: '12',
      change: '+3',
      trend: 'down',
      icon: AlertTriangle,
      color: 'yellow',
    },
    {
      title: 'Operations/Day',
      value: '1,847',
      change: '+247',
      trend: 'up',
      icon: Activity,
      color: 'cyan',
    },
  ];

  const getKPIColorClasses = (color) => {
    const configs = {
      green: {
        gradient: 'from-space-green/20 to-emerald-500/20',
        border: 'border-space-green/30',
        icon: 'bg-gradient-to-br from-space-green to-emerald-500',
        text: 'text-space-green',
      },
      blue: {
        gradient: 'from-space-blue/20 to-space-cyan/20',
        border: 'border-space-blue/30',
        icon: 'bg-gradient-to-br from-space-blue to-space-cyan',
        text: 'text-space-blue',
      },
      yellow: {
        gradient: 'from-yellow-500/20 to-orange-500/20',
        border: 'border-yellow-500/30',
        icon: 'bg-gradient-to-br from-yellow-500 to-orange-500',
        text: 'text-yellow-400',
      },
      cyan: {
        gradient: 'from-space-cyan/20 to-blue-500/20',
        border: 'border-space-cyan/30',
        icon: 'bg-gradient-to-br from-space-cyan to-blue-500',
        text: 'text-space-cyan',
      },
    };
    return configs[color];
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Analytics Dashboard</h1>
          <p className="text-gray-400">Comprehensive fleet performance metrics and insights</p>
        </div>
        
        <div className="flex gap-2">
          {['24h', '7d', '30d', '90d'].map((range) => (
            <motion.button
              key={range}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                timeRange === range
                  ? 'bg-space-blue text-white shadow-neon-blue'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {range}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          const colors = getKPIColorClasses(kpi.color);
          
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className={`card-glass p-5 bg-gradient-to-br ${colors.gradient} border-2 ${colors.border} relative overflow-hidden group`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative flex items-start justify-between mb-3">
                <div className={`p-2.5 rounded-lg ${colors.icon}`}>
                  <Icon size={20} className="text-white" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${
                  kpi.trend === 'up' ? 'text-space-green' : 'text-space-red'
                }`}>
                  {kpi.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {kpi.change}
                </div>
              </div>
              
              <div className="relative">
                <p className="text-gray-400 text-xs font-semibold mb-1">{kpi.title}</p>
                <h3 className="text-3xl font-bold text-white tracking-tight">{kpi.value}</h3>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trends */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="card-glass p-6"
        >
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <Activity className="text-space-blue" size={20} />
            Fleet Performance Trends
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00d9ff40',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="uptime"
                stroke="#00ff88"
                strokeWidth={2}
                dot={{ fill: '#00ff88', r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="operations"
                stroke="#00d9ff"
                strokeWidth={2}
                dot={{ fill: '#00d9ff', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Health Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="card-glass p-6"
        >
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <Satellite className="text-space-green" size={20} />
            Satellite Health Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={healthData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {healthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fleet Comparison Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card-glass p-6"
        >
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <TrendingUp className="text-space-cyan" size={20} />
            Fleet Metrics Comparison
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={fleetMetrics}>
              <PolarGrid stroke="#ffffff20" />
              <PolarAngleAxis dataKey="name" stroke="#94a3b8" />
              <PolarRadiusAxis stroke="#94a3b8" />
              <Radar
                name="Reliability"
                dataKey="reliability"
                stroke="#00ff88"
                fill="#00ff88"
                fillOpacity={0.3}
              />
              <Radar
                name="Efficiency"
                dataKey="efficiency"
                stroke="#00d9ff"
                fill="#00d9ff"
                fillOpacity={0.3}
              />
              <Radar
                name="Performance"
                dataKey="performance"
                stroke="#ffaa00"
                fill="#ffaa00"
                fillOpacity={0.3}
              />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Alert Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="card-glass p-6"
        >
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <AlertTriangle className="text-yellow-400" size={20} />
            Alert Trends by Severity
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={alertTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0e27',
                  border: '1px solid #00d9ff40',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="critical" stackId="a" fill="#ff0055" />
              <Bar dataKey="high" stackId="a" fill="#ff8800" />
              <Bar dataKey="medium" stackId="a" fill="#ffaa00" />
              <Bar dataKey="low" stackId="a" fill="#00d9ff" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Resource Utilization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card-glass p-6"
      >
        <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <Clock className="text-space-blue" size={20} />
          Resource Utilization (24h)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={resourceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0a0e27',
                border: '1px solid #00d9ff40',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="cpu"
              stackId="1"
              stroke="#00d9ff"
              fill="#00d9ff"
              fillOpacity={0.6}
            />
            <Area
              type="monotone"
              dataKey="memory"
              stackId="1"
              stroke="#00ff88"
              fill="#00ff88"
              fillOpacity={0.6}
            />
            <Area
              type="monotone"
              dataKey="bandwidth"
              stackId="1"
              stroke="#ffaa00"
              fill="#ffaa00"
              fillOpacity={0.6}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default Analytics;
