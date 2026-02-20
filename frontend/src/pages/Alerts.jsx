import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Clock, AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react';
import { alerts } from '../data/dummyAlerts';

const Alerts = () => {
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-space-red/10',
          borderColor: 'border-space-red/30',
          textColor: 'text-space-red',
          iconBg: 'bg-space-red/20',
          badgeBg: 'bg-space-red/20',
        };
      case 'warning':
        return {
          icon: AlertCircle,
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/30',
          textColor: 'text-yellow-400',
          iconBg: 'bg-yellow-500/20',
          badgeBg: 'bg-yellow-500/20',
        };
      default:
        return {
          icon: Info,
          bgColor: 'bg-space-blue/10',
          borderColor: 'border-space-blue/30',
          textColor: 'text-space-blue',
          iconBg: 'bg-space-blue/20',
          badgeBg: 'bg-space-blue/20',
        };
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <AlertTriangle size={16} />;
      case 'monitoring':
        return <AlertCircle size={16} />;
      case 'resolved':
        return <CheckCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
  };

  // Filter alerts
  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
    const matchesStatus = filterStatus === 'all' || alert.status === filterStatus;
    return matchesSeverity && matchesStatus;
  });

  // Group alerts by date
  const groupedAlerts = filteredAlerts.reduce((groups, alert) => {
    const date = formatTimestamp(alert.timestamp).date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(alert);
    return groups;
  }, {});

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gradient mb-2">System Alerts</h1>
        <p className="text-gray-400">Monitor and manage all system notifications</p>
      </motion.div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="card-glass p-4 bg-space-red/5 border-space-red/20">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={20} className="text-space-red" />
            <span className="text-sm text-gray-400">Critical</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {alerts.filter(a => a.severity === 'critical').length}
          </p>
        </div>

        <div className="card-glass p-4 bg-yellow-500/5 border-yellow-500/20">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle size={20} className="text-yellow-400" />
            <span className="text-sm text-gray-400">Warning</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {alerts.filter(a => a.severity === 'warning').length}
          </p>
        </div>

        <div className="card-glass p-4 bg-space-blue/5 border-space-blue/20">
          <div className="flex items-center gap-2 mb-2">
            <Info size={20} className="text-space-blue" />
            <span className="text-sm text-gray-400">Info</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {alerts.filter(a => a.severity === 'info').length}
          </p>
        </div>

        <div className="card-glass p-4 bg-space-green/5 border-space-green/20">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={20} className="text-space-green" />
            <span className="text-sm text-gray-400">Resolved</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {alerts.filter(a => a.status === 'resolved').length}
          </p>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="card-glass p-4"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex items-center gap-2 flex-1">
            <Filter size={20} className="text-gray-400" />
            <span className="text-sm text-gray-400">Filter by:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-space-blue transition-all"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical</option>
              <option value="warning">Warning</option>
              <option value="info">Info</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-space-blue transition-all"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="monitoring">Monitoring</option>
              <option value="resolved">Resolved</option>
              <option value="scheduled">Scheduled</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Alerts List */}
      <div className="space-y-6">
        {Object.entries(groupedAlerts).map(([date, dateAlerts], groupIndex) => (
          <motion.div
            key={date}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + groupIndex * 0.1, duration: 0.5 }}
          >
            {/* Date Header */}
            <div className="flex items-center gap-3 mb-4">
              <Clock size={16} className="text-gray-500" />
              <h3 className="text-sm font-semibold text-gray-400">{date}</h3>
              <div className="flex-1 h-px bg-white/10"></div>
            </div>

            {/* Alerts for this date */}
            <div className="space-y-3">
              {dateAlerts.map((alert, index) => {
                const config = getSeverityConfig(alert.severity);
                const Icon = config.icon;
                const timestamp = formatTimestamp(alert.timestamp);

                return (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.01 }}
                    className={`card-glass p-5 ${config.bgColor} border ${config.borderColor} transition-all cursor-pointer`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className={`p-3 rounded-lg ${config.iconBg} flex-shrink-0`}>
                        <Icon size={24} className={config.textColor} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <h4 className="font-bold text-white text-lg mb-1">
                              {alert.satelliteName}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span>{alert.id}</span>
                              <span>•</span>
                              <span>{timestamp.time}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className={`status-badge ${config.badgeBg} ${config.textColor} border ${config.borderColor}`}>
                              {alert.severity.toUpperCase()}
                            </span>
                          </div>
                        </div>

                        <p className="text-gray-300 text-sm mb-3">{alert.description}</p>

                        <div className="flex items-center gap-4 text-xs">
                          <div className="flex items-center gap-1 text-gray-500">
                            <span className="font-semibold">Type:</span>
                            <span className="capitalize">{alert.type}</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-500">
                            <span className="font-semibold">Status:</span>
                            <span className="flex items-center gap-1 capitalize">
                              {getStatusIcon(alert.status)}
                              {alert.status}
                            </span>
                          </div>
                          {alert.estimatedImpactTime && alert.estimatedImpactTime !== 'N/A' && (
                            <div className={`flex items-center gap-1 ${config.textColor} font-semibold`}>
                              <Clock size={12} />
                              <span>ETA: {alert.estimatedImpactTime}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1 ml-auto">
                            <span className="text-gray-500">Risk Level:</span>
                            <span className={`font-bold ${config.textColor}`}>
                              {alert.riskLevel}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* No Results */}
      {filteredAlerts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card-glass p-12 text-center"
        >
          <Info size={48} className="text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No alerts found matching your criteria</p>
        </motion.div>
      )}

      {/* Results Count */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-sm text-gray-400 text-center"
      >
        Showing {filteredAlerts.length} of {alerts.length} alerts
      </motion.div>
    </div>
  );
};

export default Alerts;
