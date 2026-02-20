import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Satellite, 
  Bell, 
  Shield, 
  Menu, 
  X,
  LogOut,
  ChevronRight,
  Map,
  BarChart3,
  Command,
  Keyboard
} from 'lucide-react';
import CollisionWarnings from './CollisionWarnings';
import KeyboardShortcutsHelp, { useKeyboardShortcuts } from './KeyboardShortcuts';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const { showHelp, setShowHelp } = useKeyboardShortcuts();

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/satellites', icon: Satellite, label: 'Satellites' },
    { path: '/ground-track', icon: Map, label: 'Ground Track' },
    { path: '/mission-control', icon: Command, label: 'Mission Control' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/alerts', icon: Bell, label: 'Alerts' },
  ];

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-space-darker stars-bg">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Overlay for mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 h-full w-72 card-glass border-r border-white/10 z-50 flex flex-col"
            >
              {/* Logo Section */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-space-blue to-space-cyan shadow-neon-blue">
                      <Shield size={24} className="text-white" />
                    </div>
                    <div>
                      <h1 className="text-lg font-bold text-gradient">VyomRakshak</h1>
                      <p className="text-xs text-gray-500">Defense Command</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-all"
                  >
                    <X size={20} className="text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
                        isActive
                          ? 'bg-gradient-to-r from-space-blue/20 to-space-cyan/20 border border-space-blue/30 text-white shadow-neon-blue'
                          : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon size={20} className={isActive ? 'text-space-blue' : ''} />
                        <span className="font-medium flex-1">{item.label}</span>
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring' }}
                          >
                            <ChevronRight size={18} className="text-space-blue" />
                          </motion.div>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </nav>

              {/* User Section */}
              <div className="p-4 border-t border-white/10">
                <div className="card-glass p-4 bg-white/5 mb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-space-blue to-space-cyan flex items-center justify-center font-bold">
                      CO
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white">Command Officer</p>
                      <p className="text-xs text-gray-500">Mission Control</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:bg-space-red/10 hover:text-space-red transition-all"
                >
                  <LogOut size={18} />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-72' : 'ml-0'}`}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 card-glass border-b border-white/10 backdrop-blur-lg">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-white/5 transition-all"
            >
              <Menu size={24} className="text-gray-400" />
            </button>

            <div className="flex items-center gap-4">
              {/* Keyboard Shortcuts Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowHelp(true)}
                className="p-2 rounded-lg hover:bg-white/10 transition-all"
                title="Keyboard Shortcuts (?)"
              >
                <Keyboard size={20} className="text-gray-400" />
              </motion.button>

              {/* Status Indicator */}
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-space-green/10 border border-space-green/30">
                <div className="w-2 h-2 rounded-full bg-space-green animate-pulse"></div>
                <span className="text-xs font-semibold text-space-green">SYSTEM ONLINE</span>
              </div>

              {/* Current Time */}
              <div className="hidden md:block text-sm text-gray-400 font-mono">
                {new Date().toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: false 
                })}
              </div>
            </div>
          </div>
        </header>

        {/* Collision Warnings */}
        <CollisionWarnings />

        {/* Page Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>

      {/* Keyboard Shortcuts Help */}
      <KeyboardShortcutsHelp isOpen={showHelp} onClose={() => setShowHelp(false)} />
    </div>
  );
};

export default Layout;
