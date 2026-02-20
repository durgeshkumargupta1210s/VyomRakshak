import { motion } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const AlertItem = ({ alert, delay = 0 }) => {
  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-space-red/10',
          borderColor: 'border-space-red/30',
          textColor: 'text-space-red',
          iconBg: 'bg-space-red/20',
          gradient: 'from-space-red/20 via-space-red/5 to-transparent',
          pulse: 'animate-pulse',
        };
      case 'warning':
        return {
          icon: AlertCircle,
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/30',
          textColor: 'text-yellow-400',
          iconBg: 'bg-yellow-500/20',
          gradient: 'from-yellow-500/20 via-yellow-500/5 to-transparent',
          pulse: '',
        };
      default:
        return {
          icon: Info,
          bgColor: 'bg-space-blue/10',
          borderColor: 'border-space-blue/30',
          textColor: 'text-space-blue',
          iconBg: 'bg-space-blue/20',
          gradient: 'from-space-blue/20 via-space-blue/5 to-transparent',
          pulse: '',
        };
    }
  };

  const config = getSeverityConfig(alert.severity);
  const Icon = config.icon;

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      whileHover={{ scale: 1.02, x: 8 }}
      className={`p-5 rounded-xl border-l-4 ${config.borderColor} border-t border-b border-r border-gray-800/50 bg-gradient-to-r ${config.gradient} backdrop-blur-sm transition-all duration-300 hover:shadow-lg cursor-pointer group relative overflow-hidden`}
    >
      {/* Animated background glow */}
      <div className={`absolute inset-0 bg-gradient-to-r ${config.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      
      <div className="relative flex items-start gap-4">
        <motion.div 
          className={`p-3 rounded-xl ${config.iconBg} ${config.borderColor} border-2 flex-shrink-0`}
          whileHover={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <Icon size={22} className={`${config.textColor} ${config.pulse}`} />
          {alert.severity === 'critical' && (
            <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full bg-space-red ${config.pulse}`} />
          )}
        </motion.div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold text-white text-base">{alert.satelliteName}</h4>
                <ArrowRight size={16} className="text-gray-600 group-hover:text-space-cyan group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{alert.description}</p>
            </div>
            <span className={`text-xs px-3 py-1.5 rounded-full ${config.bgColor} ${config.textColor} border-2 ${config.borderColor} font-bold flex-shrink-0 uppercase tracking-wider`}>
              {alert.severity}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5 text-gray-500">
              <Clock size={14} />
              <span className="font-medium">{formatTime(alert.timestamp)}</span>
            </div>
            {alert.estimatedImpactTime && alert.estimatedImpactTime !== 'N/A' && (
              <div className={`flex items-center gap-1.5 ${config.textColor} font-semibold`}>
                <div className={`w-1.5 h-1.5 rounded-full ${config.textColor.replace('text-', 'bg-')} ${config.pulse}`} />
                <span>ETA: {alert.estimatedImpactTime}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AlertItem;
