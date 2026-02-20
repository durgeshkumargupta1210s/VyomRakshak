import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import { motion } from 'framer-motion';
import { Satellite, Radio, MapPin, Globe, Activity } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const GroundTrack = () => {
  const [selectedSatellite, setSelectedSatellite] = useState(null);
  const [showGroundStations, setShowGroundStations] = useState(true);
  const [showCoverage, setShowCoverage] = useState(true);

  // Generate realistic satellite ground track positions
  const generateGroundTrack = (satelliteId, baseOrbit) => {
    const positions = [];
    const numPoints = 50;
    
    for (let i = 0; i < numPoints; i++) {
      const progress = i / numPoints;
      const lat = baseOrbit.inclination * Math.sin(progress * Math.PI * 4);
      const lng = -180 + (360 * progress) + baseOrbit.offset;
      positions.push([lat, lng % 360 - 180]);
    }
    return positions;
  };

  // Mock satellite data with current positions
  const satellites = [
    {
      id: 'SAT-001',
      name: 'Guardian Alpha',
      position: [28.6139, 77.2090], // Delhi
      status: 'operational',
      altitude: 550,
      velocity: 7.6,
      groundTrack: generateGroundTrack('SAT-001', { inclination: 51.6, offset: 0 }),
      color: '#00ff88'
    },
    {
      id: 'SAT-002',
      name: 'Sentinel Prime',
      position: [51.5074, -0.1278], // London
      status: 'warning',
      altitude: 620,
      velocity: 7.5,
      groundTrack: generateGroundTrack('SAT-002', { inclination: 65, offset: 45 }),
      color: '#ffaa00'
    },
    {
      id: 'SAT-003',
      name: 'Defender One',
      position: [40.7128, -74.0060], // New York
      status: 'operational',
      altitude: 580,
      velocity: 7.7,
      groundTrack: generateGroundTrack('SAT-003', { inclination: 45, offset: 90 }),
      color: '#00ff88'
    },
    {
      id: 'SAT-004',
      name: 'Watcher Beta',
      position: [35.6762, 139.6503], // Tokyo
      status: 'critical',
      altitude: 700,
      velocity: 7.4,
      groundTrack: generateGroundTrack('SAT-004', { inclination: 75, offset: 135 }),
      color: '#ff0055'
    },
    {
      id: 'SAT-005',
      name: 'Shield Gamma',
      position: [-33.8688, 151.2093], // Sydney
      status: 'operational',
      altitude: 650,
      velocity: 7.5,
      groundTrack: generateGroundTrack('SAT-005', { inclination: 55, offset: 180 }),
      color: '#00ff88'
    },
  ];

  // Ground stations
  const groundStations = [
    { id: 'GS-001', name: 'Mumbai Station', position: [19.0760, 72.8777], range: 2000 },
    { id: 'GS-002', name: 'Bangalore Station', position: [12.9716, 77.5946], range: 2500 },
    { id: 'GS-003', name: 'Delhi Station', position: [28.7041, 77.1025], range: 2200 },
  ];

  // Create custom satellite icons
  const createSatelliteIcon = (color) => {
    return L.divIcon({
      className: 'custom-satellite-marker',
      html: `<div style="background: ${color}; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 15px ${color};"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
  };

  const createGroundStationIcon = () => {
    return L.divIcon({
      className: 'custom-station-marker',
      html: `<div style="background: #00d9ff; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px #00d9ff;"></div>`,
      iconSize: [12, 12],
      iconAnchor: [6, 6],
    });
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
          <h1 className="text-3xl font-bold text-gradient mb-2">Ground Track Map</h1>
          <p className="text-gray-400">Real-time satellite positions and ground coverage</p>
        </div>
        
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowGroundStations(!showGroundStations)}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              showGroundStations 
                ? 'bg-space-blue text-white shadow-neon-blue' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            <Radio size={18} />
            Ground Stations
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCoverage(!showCoverage)}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              showCoverage 
                ? 'bg-space-cyan text-white shadow-neon-cyan' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            <Globe size={18} />
            Coverage Areas
          </motion.button>
        </div>
      </motion.div>

      {/* Map Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card-glass p-4 h-[600px] relative overflow-hidden"
      >
        <MapContainer
          center={[20, 0]}
          zoom={2}
          style={{ height: '100%', width: '100%', borderRadius: '12px' }}
          className="z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          {/* Satellite markers and ground tracks */}
          {satellites.map((sat) => (
            <div key={sat.id}>
              {/* Ground track line */}
              <Polyline
                positions={sat.groundTrack}
                pathOptions={{
                  color: sat.color,
                  weight: 2,
                  opacity: 0.6,
                  dashArray: '5, 10',
                }}
              />
              
              {/* Satellite marker */}
              <Marker
                position={sat.position}
                icon={createSatelliteIcon(sat.color)}
                eventHandlers={{
                  click: () => setSelectedSatellite(sat),
                }}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-bold text-lg mb-1">{sat.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{sat.id}</p>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className={`font-bold ${
                          sat.status === 'operational' ? 'text-green-600' :
                          sat.status === 'warning' ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {sat.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Altitude:</span>
                        <span className="font-semibold">{sat.altitude} km</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Velocity:</span>
                        <span className="font-semibold">{sat.velocity} km/s</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
              
              {/* Coverage area */}
              {showCoverage && (
                <Circle
                  center={sat.position}
                  radius={sat.altitude * 10}
                  pathOptions={{
                    color: sat.color,
                    fillColor: sat.color,
                    fillOpacity: 0.1,
                    weight: 1,
                  }}
                />
              )}
            </div>
          ))}
          
          {/* Ground stations */}
          {showGroundStations && groundStations.map((station) => (
            <div key={station.id}>
              <Marker
                position={station.position}
                icon={createGroundStationIcon()}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-bold mb-1">{station.name}</h3>
                    <p className="text-xs text-gray-600">{station.id}</p>
                    <p className="text-xs mt-1">Range: {station.range} km</p>
                  </div>
                </Popup>
              </Marker>
              
              {/* Station range circle */}
              <Circle
                center={station.position}
                radius={station.range * 1000}
                pathOptions={{
                  color: '#00d9ff',
                  fillColor: '#00d9ff',
                  fillOpacity: 0.05,
                  weight: 1,
                  dashArray: '5, 5',
                }}
              />
            </div>
          ))}
        </MapContainer>
      </motion.div>

      {/* Satellite Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {satellites.map((sat, index) => (
          <motion.div
            key={sat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -5 }}
            onClick={() => setSelectedSatellite(sat)}
            className={`card-glass p-4 cursor-pointer transition-all ${
              selectedSatellite?.id === sat.id ? 'ring-2 ring-space-cyan' : ''
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full animate-pulse"
                  style={{ backgroundColor: sat.color }}
                />
                <Satellite size={20} className="text-gray-400" />
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${
                sat.status === 'operational' ? 'bg-green-500/20 text-green-400' :
                sat.status === 'warning' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-red-500/20 text-red-400'
              }`}>
                {sat.status}
              </span>
            </div>
            
            <h3 className="text-white font-bold mb-1">{sat.name}</h3>
            <p className="text-xs text-gray-500 mb-2">{sat.id}</p>
            
            <div className="space-y-1 text-xs text-gray-400">
              <div className="flex justify-between">
                <span>Alt:</span>
                <span className="text-white font-medium">{sat.altitude} km</span>
              </div>
              <div className="flex justify-between">
                <span>Vel:</span>
                <span className="text-white font-medium">{sat.velocity} km/s</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="card-glass p-4"
      >
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <MapPin size={18} className="text-space-cyan" />
          Map Legend
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-space-green border-2 border-white"></div>
            <span className="text-gray-400">Operational Satellite</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-white"></div>
            <span className="text-gray-400">Warning Status</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-space-red border-2 border-white"></div>
            <span className="text-gray-400">Critical Status</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-space-cyan border-2 border-white"></div>
            <span className="text-gray-400">Ground Station</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default GroundTrack;
