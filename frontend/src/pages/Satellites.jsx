import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowUpDown, Activity } from 'lucide-react';
import SatelliteModal from '../components/SatelliteModal';
import { satellites } from '../data/dummySatellites';

const Satellites = () => {
  const navigate = useNavigate();
  const [selectedSatellite, setSelectedSatellite] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const getStatusColor = (status) => {
    switch (status) {
      case 'critical':
        return 'bg-space-red/20 text-space-red border border-space-red/30';
      case 'warning':
        return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30';
      default:
        return 'bg-space-green/20 text-space-green border border-space-green/30';
    }
  };

  const getRiskColor = (score) => {
    if (score >= 70) return 'text-space-red';
    if (score >= 50) return 'text-yellow-400';
    if (score >= 30) return 'text-space-blue';
    return 'text-space-green';
  };

  // Filter and sort satellites
  const filteredSatellites = satellites
    .filter(sat => {
      const matchesSearch = sat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           sat.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || sat.status === filterStatus;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'risk':
          return b.riskScore - a.riskScore;
        case 'velocity':
          return b.velocity - a.velocity;
        case 'altitude':
          return b.altitude - a.altitude;
        default:
          return 0;
      }
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gradient mb-2">Satellite Fleet</h1>
        <p className="text-gray-400">Comprehensive tracking and monitoring</p>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="card-glass p-4"
      >
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search satellites..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-space-blue transition-all"
            />
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-space-blue transition-all"
            >
              <option value="all">All Status</option>
              <option value="operational">Operational</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <ArrowUpDown size={20} className="text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-space-blue transition-all"
            >
              <option value="name">Name</option>
              <option value="risk">Risk Score</option>
              <option value="velocity">Velocity</option>
              <option value="altitude">Altitude</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Satellites Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="card-glass overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4 text-sm font-semibold text-gray-400">Satellite</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-400">Type</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-400">Velocity</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-400">Altitude</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-400">Risk Score</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-400">Status</th>
                <th className="text-left p-4 text-sm font-semibold text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSatellites.map((sat, index) => (
                <motion.tr
                  key={sat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedSatellite(sat)}
                  className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-all"
                >
                  <td className="p-4">
                    <div>
                      <div className="font-semibold text-white">{sat.name}</div>
                      <div className="text-xs text-gray-500">{sat.id}</div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-300 text-sm">{sat.type}</td>
                  <td className="p-4 text-white font-mono">{sat.velocity} km/s</td>
                  <td className="p-4 text-white font-mono">{sat.altitude} km</td>
                  <td className="p-4">
                    <span className={`text-lg font-bold ${getRiskColor(sat.riskScore)}`}>
                      {sat.riskScore}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`status-badge ${getStatusColor(sat.status)}`}>
                      {sat.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/telemetry?id=${sat.id}`);
                      }}
                      className="flex items-center gap-2 px-3 py-1.5 bg-space-blue/20 hover:bg-space-blue/40 border border-space-blue/30 rounded-lg text-space-blue text-sm transition-all"
                    >
                      <Activity size={16} />
                      <span>Telemetry</span>
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* No Results */}
        {filteredSatellites.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No satellites found matching your criteria</p>
          </div>
        )}
      </motion.div>

      {/* Results Count */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-sm text-gray-400 text-center"
      >
        Showing {filteredSatellites.length} of {satellites.length} satellites
      </motion.div>

      {/* Satellite Modal */}
      {selectedSatellite && (
        <SatelliteModal
          satellite={selectedSatellite}
          onClose={() => setSelectedSatellite(null)}
        />
      )}
    </div>
  );
};

export default Satellites;
