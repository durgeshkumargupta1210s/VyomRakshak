import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Clock, Satellite } from 'lucide-react';
import { useState, useEffect } from 'react';

const CollisionWarnings = () => {
  const [warnings, setWarnings] = useState([
    {
      id: 1,
      satellite1: 'SAT-004',
      satellite2: 'DEBRIS-2847',
      probability: 0.45,
      distance: 350,
      timeToClosest: '12m 34s',
      severity: 'high',
      timestamp: new Date().toISOString(),
    },
    {
      id: 2,
      satellite1: 'SAT-002',
      satellite2: 'SAT-007',
      probability: 0.12,
      distance: 1200,
      timeToClosest: '28m 15s',
      severity: 'medium',
      timestamp: new Date().toISOString(),
    },
  ]);

  const [dismissed, setDismissed] = useState(new Set());

  const dismissWarning = (id) => {
    setDismissed(prev => new Set([...prev, id]));
  };

  const handleInitiateManeuver = (warning) => {
    console.log('Initiating maneuver for:', warning);
    alert(`Initiating evasive maneuver for ${warning.satellite1}\nTarget: ${warning.satellite2}\nProbability: ${(warning.probability * 100).toFixed(1)}%`);
    // Here you can add actual maneuver logic
  };

  const handleViewDetails = (warning) => {
    console.log('Viewing details for:', warning);
    const details = `
Collision Risk Details:
━━━━━━━━━━━━━━━━━━━━━━
Primary Satellite: ${warning.satellite1}
Secondary Object: ${warning.satellite2}
Collision Probability: ${(warning.probability * 100).toFixed(1)}%
Minimum Distance: ${warning.distance} meters
Time to Closest Approach: ${warning.timeToClosest}
Severity Level: ${warning.severity.toUpperCase()}
Detected At: ${new Date(warning.timestamp).toLocaleString()}
━━━━━━━━━━━━━━━━━━━━━━

Recommended Action: ${warning.probability > 0.3 ? 'IMMEDIATE MANEUVER REQUIRED' : 'Monitor trajectory'}
    `;
    alert(details.trim());
    // Here you can open a modal or detailed view
  };

  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          bg: 'from-space-red/30 via-space-red/10 to-transparent',
          border: 'border-space-red',
          text: 'text-space-red',
          icon: 'bg-space-red',
        };
      case 'high':
        return {
          bg: 'from-orange-500/30 via-orange-500/10 to-transparent',
          border: 'border-orange-500',
          text: 'text-orange-400',
          icon: 'bg-orange-500',
        };
      case 'medium':
        return {
          bg: 'from-yellow-500/30 via-yellow-500/10 to-transparent',
          border: 'border-yellow-500',
          text: 'text-yellow-400',
          icon: 'bg-yellow-500',
        };
      default:
        return {
          bg: 'from-space-blue/30 via-space-blue/10 to-transparent',
          border: 'border-space-blue',
          text: 'text-space-blue',
          icon: 'bg-space-blue',
        };
    }
  };

  const activeWarnings = warnings.filter(w => !dismissed.has(w.id));

  if (activeWarnings.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-2xl px-4"
    >
      <AnimatePresence>
        {activeWarnings.map((warning, index) => {
          const config = getSeverityConfig(warning.severity);

          return (
            <motion.div
              key={warning.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: index * 10, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className={`mb-2 bg-gradient-to-r ${config.bg} backdrop-blur-xl border-2 ${config.border} rounded-xl shadow-2xl overflow-hidden`}
            >
              <div className="p-4">
                <div className="flex items-start gap-3">
                  {/* Icon */}
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`p-2 rounded-lg ${config.icon}`}
                  >
                    <AlertTriangle size={24} className="text-white" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className={`text-lg font-bold ${config.text} mb-1`}>
                      Collision Risk Detected
                    </h3>
                    <p className="text-white text-sm mb-3">
                      <span className="font-semibold">{warning.satellite1}</span>
                      {' '} and {' '}
                      <span className="font-semibold">{warning.satellite2}</span>
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div className="bg-black/20 rounded-lg p-2">
                        <div className="text-xs text-gray-400 mb-1">Probability</div>
                        <div className={`text-lg font-bold ${config.text}`}>
                          {(warning.probability * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-2">
                        <div className="text-xs text-gray-400 mb-1">Min Distance</div>
                        <div className="text-lg font-bold text-white">
                          {warning.distance} m
                        </div>
                      </div>
                      <div className="bg-black/20 rounded-lg p-2 flex flex-col">
                        <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                          <Clock size={12} />
                          Time to CPA
                        </div>
                        <div className="text-lg font-bold text-white">
                          {warning.timeToClosest}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <motion.button
                        onClick={() => handleInitiateManeuver(warning)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-4 py-2 rounded-lg ${config.icon} text-white text-sm font-semibold flex items-center gap-2 cursor-pointer`}
                      >
                        <Satellite size={16} />
                        Initiate Maneuver
                      </motion.button>
                      <motion.button
                        onClick={() => handleViewDetails(warning)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-all cursor-pointer"
                      >
                        View Details
                      </motion.button>
                    </div>
                  </div>

                  {/* Close button */}
                  <button
                    onClick={() => dismissWarning(warning.id)}
                    className="p-2 rounded-lg hover:bg-white/10 transition-all"
                  >
                    <X size={20} className="text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Progress bar */}
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 30, ease: "linear" }}
                className={`h-1 ${config.icon} origin-left`}
                onAnimationComplete={() => dismissWarning(warning.id)}
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
};

export default CollisionWarnings;
