import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, title, value, subtitle, color = 'blue', delay = 0 }) => {
  const colorClasses = {
    blue: {
      gradient: 'from-space-blue/20 via-space-blue/10 to-space-cyan/20',
      border: 'border-space-blue/30',
      text: 'text-space-blue',
      glow: 'group-hover:shadow-neon-blue',
      iconBg: 'bg-gradient-to-br from-space-blue to-space-cyan',
    },
    green: {
      gradient: 'from-space-green/20 via-emerald-500/10 to-space-green/20',
      border: 'border-space-green/30',
      text: 'text-space-green',
      glow: 'group-hover:shadow-neon-green',
      iconBg: 'bg-gradient-to-br from-space-green to-emerald-500',
    },
    red: {
      gradient: 'from-space-red/20 via-red-500/10 to-space-red/20',
      border: 'border-space-red/30',
      text: 'text-space-red',
      glow: 'group-hover:shadow-neon-red',
      iconBg: 'bg-gradient-to-br from-space-red to-red-500',
    },
    yellow: {
      gradient: 'from-yellow-500/20 via-orange-500/10 to-yellow-500/20',
      border: 'border-yellow-500/30',
      text: 'text-yellow-400',
      glow: 'group-hover:shadow-yellow-500/50',
      iconBg: 'bg-gradient-to-br from-yellow-500 to-orange-500',
    },
  };

  const config = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.03, y: -5 }}
      className="group"
    >
      <div className={`card-glass p-6 bg-gradient-to-br ${config.gradient} border-2 ${config.border} transition-all duration-300 ${config.glow} relative overflow-hidden`}>
        {/* Animated background effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-1.5 h-1.5 rounded-full ${config.iconBg} animate-pulse`} />
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{title}</p>
            </div>
            <h3 className="text-4xl font-bold text-white mb-2 tracking-tight">{value}</h3>
            {subtitle && (
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-gray-600" />
                {subtitle}
              </p>
            )}
          </div>
          <motion.div 
            className={`p-3.5 rounded-xl ${config.iconBg} shadow-lg relative`}
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <Icon size={28} className="text-white relative z-10" />
            <div className="absolute inset-0 bg-white/20 rounded-xl blur-sm" />
          </motion.div>
        </div>
        
        {/* Bottom accent line */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 ${config.iconBg} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
      </div>
    </motion.div>
  );
};

export default StatCard;
