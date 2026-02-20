import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Satellites from './pages/Satellites';
import Alerts from './pages/Alerts';
import GroundTrack from './pages/GroundTrack';
import Analytics from './pages/Analytics';
import MissionControl from './pages/MissionControl';
import Telemetry from './pages/Telemetry';

function App() {
  return (
    <Router>
      <Routes>
        {/* Login Route */}
        <Route path="/" element={<Login />} />
        
        {/* Protected Routes with Layout */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/satellites" element={<Satellites />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/ground-track" element={<GroundTrack />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/mission-control" element={<MissionControl />} />
          <Route path="/telemetry" element={<Telemetry />} />
        </Route>
        
        {/* Redirect any unknown routes to login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
