import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Satellite,
  Power,
  RefreshCw,
  Radio,
  Orbit,
  Zap,
  Settings,
  Play,
  Pause,
  RotateCcw,
  CheckSquare,
  Square,
  Send,
  AlertCircle,
  ChevronDown,
  Command
} from 'lucide-react';

const MissionControl = () => {
  const [selectedSatellites, setSelectedSatellites] = useState([]);
  const [activeCommand, setActiveCommand] = useState(null);
  const [commandHistory, setCommandHistory] = useState([
    { id: 1, time: '14:32:15', satellite: 'SAT-001', command: 'System Check', status: 'completed' },
    { id: 2, time: '14:28:42', satellite: 'SAT-003', command: 'Orbit Adjustment', status: 'completed' },
    { id: 3, time: '14:15:08', satellite: 'SAT-002', command: 'Reboot', status: 'completed' },
  ]);

  const satellites = [
    { id: 'SAT-001', name: 'Guardian Alpha', status: 'operational', power: 98, connection: 'strong' },
    { id: 'SAT-002', name: 'Sentinel Prime', status: 'warning', power: 82, connection: 'medium' },
    { id: 'SAT-003', name: 'Defender One', status: 'operational', power: 95, connection: 'strong' },
    { id: 'SAT-004', name: 'Watcher Beta', status: 'critical', power: 45, connection: 'weak' },
    { id: 'SAT-005', name: 'Shield Gamma', status: 'operational', power: 91, connection: 'strong' },
    { id: 'SAT-006', name: 'Protector Delta', status: 'operational', power: 88, connection: 'medium' },
  ];

  const commands = [
    { id: 'reboot', name: 'System Reboot', icon: RefreshCw, color: 'blue', desc: 'Restart all systems' },
    { id: 'scan', name: 'System Scan', icon: Settings, color: 'cyan', desc: 'Run diagnostic check' },
    { id: 'adjust', name: 'Orbit Adjust', icon: Orbit, color: 'green', desc: 'Modify orbital path' },
    { id: 'boost', name: 'Signal Boost', icon: Radio, color: 'yellow', desc: 'Enhance communication' },
    { id: 'power-save', name: 'Power Save', icon: Power, color: 'purple', desc: 'Reduce power consumption' },
    { id: 'emergency', name: 'Emergency Mode', icon: AlertCircle, color: 'red', desc: 'Activate emergency protocol' },
  ];

  const toggleSatellite = (satId) => {
    setSelectedSatellites(prev =>
      prev.includes(satId)
        ? prev.filter(id => id !== satId)
        : [...prev, satId]
    );
  };

  const selectAll = () => {
    if (selectedSatellites.length === satellites.length) {
      setSelectedSatellites([]);
    } else {
      setSelectedSatellites(satellites.map(s => s.id));
    }
  };

  const executeCommand = (command) => {
    if (selectedSatellites.length === 0) {
      alert('Please select at least one satellite');
      return;
    }

    const newCommand = {
      id: commandHistory.length + 1,
      time: new Date().toLocaleTimeString(),
      satellite: selectedSatellites.join(', '),
      command: command.name,
      status: 'executing',
    };

    setCommandHistory([newCommand, ...commandHistory]);
    setActiveCommand(command.id);

    // Simulate command execution
    setTimeout(() => {
      setCommandHistory(prev =>
        prev.map(cmd =>
          cmd.id === newCommand.id ? { ...cmd, status: 'completed' } : cmd
        )
      );
      setActiveCommand(null);
    }, 3000);
  };

  const getConnectionColor = (connection) => {
    switch (connection) {
      case 'strong': return 'text-space-green';
      case 'medium': return 'text-yellow-400';
      case 'weak': return 'text-space-red';
      default: return 'text-gray-400';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'bg-space-green/20 text-space-green border-space-green/30';
      case 'warning': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'critical': return 'bg-space-red/20 text-space-red border-space-red/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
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
          <h1 className="text-3xl font-bold text-gradient mb-2 flex items-center gap-3">
            <Command className="text-space-cyan" size={32} />
            Mission Control Center
          </h1>
          <p className="text-gray-400">Execute commands and manage satellite operations</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-space-blue/20 border border-space-blue/30 rounded-lg">
            <span className="text-sm text-gray-400">Selected: </span>
            <span className="text-white font-bold">{selectedSatellites.length}</span>
            <span className="text-gray-500"> / {satellites.length}</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Satellite Selection Panel */}
        <div className="lg:col-span-1 space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card-glass p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Satellite className="text-space-cyan" size={20} />
                Satellite Fleet
              </h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={selectAll}
                className="px-3 py-1.5 bg-space-blue/20 hover:bg-space-blue/30 rounded-lg text-xs font-semibold text-space-cyan transition-all"
              >
                {selectedSatellites.length === satellites.length ? 'Deselect All' : 'Select All'}
              </motion.button>
            </div>

            <div className="space-y-2">
              {satellites.map((sat, index) => (
                <motion.div
                  key={sat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 5 }}
                  onClick={() => toggleSatellite(sat.id)}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedSatellites.includes(sat.id)
                      ? 'bg-space-cyan/10 border-space-cyan'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      {selectedSatellites.includes(sat.id) ? (
                        <CheckSquare className="text-space-cyan" size={20} />
                      ) : (
                        <Square className="text-gray-600" size={20} />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white font-semibold text-sm">{sat.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(sat.status)}`}>
                          {sat.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">{sat.id}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-gray-400">
                            <Radio size={12} className={`inline ${getConnectionColor(sat.connection)}`} /> {sat.connection}
                          </span>
                          <span className={`font-semibold ${
                            sat.power >= 80 ? 'text-space-green' : 
                            sat.power >= 50 ? 'text-yellow-400' : 'text-space-red'
                          }`}>
                            {sat.power}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Command Panel */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card-glass p-5"
          >
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <Zap className="text-yellow-400" size={20} />
              Available Commands
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {commands.map((command, index) => {
                const Icon = command.icon;
                const isExecuting = activeCommand === command.id;

                return (
                  <motion.button
                    key={command.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.03, y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => executeCommand(command)}
                    disabled={isExecuting || selectedSatellites.length === 0}
                    className={`p-4 rounded-xl border-2 text-left transition-all relative overflow-hidden group ${
                      isExecuting
                        ? 'bg-space-cyan/20 border-space-cyan'
                        : selectedSatellites.length === 0
                        ? 'bg-white/5 border-white/10 opacity-50 cursor-not-allowed'
                        : 'bg-white/5 border-white/10 hover:border-space-cyan hover:shadow-lg'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative flex items-start gap-3">
                      <div className={`p-2 rounded-lg bg-${command.color}-500/20`}>
                        <Icon size={20} className={`text-${command.color}-400`} />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="text-white font-semibold mb-1">{command.name}</h4>
                        <p className="text-xs text-gray-400">{command.desc}</p>
                      </div>

                      {isExecuting && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <RefreshCw size={20} className="text-space-cyan" />
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Command History */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="card-glass p-5"
          >
            <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
              <ChevronDown className="text-space-green" size={20} />
              Command History
            </h3>

            <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
              <AnimatePresence>
                {commandHistory.map((cmd, index) => (
                  <motion.div
                    key={cmd.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-3 bg-white/5 border border-white/10 rounded-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 text-xs font-mono">{cmd.time}</span>
                        <span className="text-gray-400 text-xs">→</span>
                        <span className="text-white text-sm font-semibold">{cmd.command}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 text-xs">{cmd.satellite}</span>
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          cmd.status === 'completed'
                            ? 'bg-space-green/20 text-space-green'
                            : cmd.status === 'executing'
                            ? 'bg-space-blue/20 text-space-blue animate-pulse'
                            : 'bg-space-red/20 text-space-red'
                        }`}>
                          {cmd.status}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MissionControl;
