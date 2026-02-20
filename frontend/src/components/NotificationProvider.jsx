import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, CheckCircle, Info, AlertCircle } from 'lucide-react';
import { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = 'info', duration = 5000) => {
    const id = Date.now() + Math.random();
    setNotifications(prev => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }

    return id;
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  }, []);

  const value = {
    notifications,
    addNotification,
    removeNotification,
    success: (message, duration) => addNotification(message, 'success', duration),
    error: (message, duration) => addNotification(message, 'error', duration),
    warning: (message, duration) => addNotification(message, 'warning', duration),
    info: (message, duration) => addNotification(message, 'info', duration),
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer notifications={notifications} onClose={removeNotification} />
    </NotificationContext.Provider>
  );
};

const NotificationContainer = ({ notifications, onClose }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return CheckCircle;
      case 'error':
        return AlertCircle;
      case 'warning':
        return AlertTriangle;
      default:
        return Info;
    }
  };

  const getColors = (type) => {
    switch (type) {
      case 'success':
        return {
          bg: 'from-space-green/20 to-emerald-500/20',
          border: 'border-space-green/50',
          icon: 'text-space-green',
        };
      case 'error':
        return {
          bg: 'from-space-red/20 to-red-500/20',
          border: 'border-space-red/50',
          icon: 'text-space-red',
        };
      case 'warning':
        return {
          bg: 'from-yellow-500/20 to-orange-500/20',
          border: 'border-yellow-500/50',
          icon: 'text-yellow-400',
        };
      default:
        return {
          bg: 'from-space-blue/20 to-space-cyan/20',
          border: 'border-space-blue/50',
          icon: 'text-space-blue',
        };
    }
  };

  return (
    <div className="fixed top-4 right-4 z-[9999] space-y-2 pointer-events-none">
      <AnimatePresence>
        {notifications.map((notification) => {
          const Icon = getIcon(notification.type);
          const colors = getColors(notification.type);

          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: 300, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 300, scale: 0.8 }}
              className={`pointer-events-auto bg-gradient-to-r ${colors.bg} backdrop-blur-xl border-2 ${colors.border} rounded-xl p-4 shadow-2xl min-w-[300px] max-w-[400px]`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`${colors.icon} flex-shrink-0 mt-0.5`} size={20} />
                <p className="text-white text-sm flex-1">{notification.message}</p>
                <button
                  onClick={() => onClose(notification.id)}
                  className="flex-shrink-0 p-1 rounded-lg hover:bg-white/10 transition-all"
                >
                  <X size={16} className="text-gray-400" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default NotificationProvider;
