import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard, X } from 'lucide-react';

// Keyboard shortcuts hook
export const useKeyboardShortcuts = () => {
  const navigate = useNavigate();
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Show help with ?
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setShowHelp(prev => !prev);
        return;
      }

      // Global shortcuts (Ctrl/Cmd + key)
      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'k':
            e.preventDefault();
            // Could open command palette here
            break;
          case 'h':
            e.preventDefault();
            navigate('/dashboard');
            break;
          case 's':
            e.preventDefault();
            navigate('/satellites');
            break;
          case 'm':
            e.preventDefault();
            navigate('/ground-track');
            break;
          case 'a':
            e.preventDefault();
            navigate('/analytics');
            break;
          case 'c':
            e.preventDefault();
            navigate('/mission-control');
            break;
          case 'n':
            e.preventDefault();
            navigate('/alerts');
            break;
          default:
            break;
        }
      }

      // Escape key
      if (e.key === 'Escape') {
        setShowHelp(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [navigate]);

  return { showHelp, setShowHelp };
};

// Keyboard shortcuts help modal
const KeyboardShortcutsHelp = ({ isOpen, onClose }) => {
  const shortcuts = [
    {
      category: 'Navigation',
      items: [
        { keys: ['Ctrl', 'H'], description: 'Go to Dashboard' },
        { keys: ['Ctrl', 'S'], description: 'Go to Satellites' },
        { keys: ['Ctrl', 'M'], description: 'Go to Ground Track Map' },
        { keys: ['Ctrl', 'C'], description: 'Go to Mission Control' },
        { keys: ['Ctrl', 'A'], description: 'Go to Analytics' },
        { keys: ['Ctrl', 'N'], description: 'Go to Alerts' },
      ],
    },
    {
      category: 'General',
      items: [
        { keys: ['?'], description: 'Show/Hide this help' },
        { keys: ['Esc'], description: 'Close dialogs' },
        { keys: ['Ctrl', 'K'], description: 'Quick command (coming soon)' },
      ],
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[10000] w-full max-w-2xl"
          >
            <div className="card-glass bg-space-dark/95 border-2 border-space-blue/30 rounded-2xl shadow-2xl shadow-space-blue/20 p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-space-blue/20">
                    <Keyboard className="text-space-blue" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-gradient">Keyboard Shortcuts</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-white/10 transition-all"
                >
                  <X className="text-gray-400" size={20} />
                </button>
              </div>

              {/* Shortcuts List */}
              <div className="space-y-6">
                {shortcuts.map((section, index) => (
                  <div key={index}>
                    <h3 className="text-sm font-bold text-space-cyan mb-3 uppercase tracking-wider">
                      {section.category}
                    </h3>
                    <div className="space-y-2">
                      {section.items.map((shortcut, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all"
                        >
                          <span className="text-gray-300">{shortcut.description}</span>
                          <div className="flex gap-1">
                            {shortcut.keys.map((key, keyIdx) => (
                              <span
                                key={keyIdx}
                                className="px-3 py-1.5 bg-space-darker border border-white/20 rounded-lg text-sm font-mono text-white shadow-lg"
                              >
                                {key}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-white/10 text-center">
                <p className="text-sm text-gray-500">
                  Press <kbd className="px-2 py-1 bg-space-darker border border-white/20 rounded text-white">?</kbd> to toggle this help
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default KeyboardShortcutsHelp;
