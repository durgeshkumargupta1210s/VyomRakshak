import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Satellite, Lock, User, ArrowRight, Globe, Radar } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [isFocused, setIsFocused] = useState({ username: false, password: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple redirect - no real authentication
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center stars-bg relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-radial from-space-blue/5 via-space-dark to-space-darker opacity-90"></div>
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,217,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      {/* Floating satellites decoration with glow */}
      <motion.div
        className="absolute top-20 left-20 text-space-blue/30 drop-shadow-[0_0_15px_rgba(0,217,255,0.3)]"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Satellite size={80} />
      </motion.div>
      
      <motion.div
        className="absolute bottom-20 right-20 text-space-cyan/30 drop-shadow-[0_0_15px_rgba(0,255,255,0.3)]"
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -10, 0]
        }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Shield size={100} />
      </motion.div>

      <motion.div
        className="absolute top-1/2 left-10 text-space-green/20"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        <Radar size={60} />
      </motion.div>

      <motion.div
        className="absolute bottom-1/4 right-1/4 text-space-cyan/20"
        animate={{ 
          rotate: [0, 360]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <Globe size={120} />
      </motion.div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        <div className="card-glass p-10 shadow-2xl border-2 border-space-blue/20 backdrop-blur-xl">
          {/* Logo & Title */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-space-blue via-space-cyan to-space-blue mb-6 shadow-neon-blue relative"
            >
              <Shield size={48} className="text-white relative z-10" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-space-blue/50 to-space-cyan/50 blur-xl animate-pulse"></div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl font-bold text-gradient mb-3 tracking-tight"
            >
              VyomRakshak
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 text-sm font-medium tracking-wide"
            >
              AI-Based Orbital Defense System
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.6 }}
              className="w-20 h-1 mx-auto mt-4 bg-gradient-to-r from-space-blue to-space-cyan rounded-full"
            ></motion.div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
            >
              <label className="block text-sm font-semibold text-gray-300 mb-3">
                Username
              </label>
              <div className="relative group">
                <User 
                  className={`absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-300 ${
                    isFocused.username ? 'text-space-cyan scale-110' : 'text-space-blue'
                  }`} 
                  size={20} 
                />
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  onFocus={() => setIsFocused({ ...isFocused, username: true })}
                  onBlur={() => setIsFocused({ ...isFocused, username: false })}
                  className="w-full bg-white/5 border-2 border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-space-cyan focus:shadow-neon-cyan transition-all duration-300"
                  placeholder="Enter username"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
            >
              <label className="block text-sm font-semibold text-gray-300 mb-3">
                Password
              </label>
              <div className="relative group">
                <Lock 
                  className={`absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-300 ${
                    isFocused.password ? 'text-space-cyan scale-110' : 'text-space-blue'
                  }`} 
                  size={20} 
                />
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  onFocus={() => setIsFocused({ ...isFocused, password: true })}
                  onBlur={() => setIsFocused({ ...isFocused, password: false })}
                  className="w-full bg-white/5 border-2 border-white/10 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-space-cyan focus:shadow-neon-cyan transition-all duration-300"
                  placeholder="Enter password"
                />
              </div>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(0,217,255,0.5)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full btn-primary py-4 text-lg font-bold rounded-xl relative group overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Access Command Center
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-space-cyan to-space-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>
          </form>

          {/* Demo Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 p-4 bg-gradient-to-r from-space-blue/10 via-space-cyan/10 to-space-blue/10 border-2 border-space-blue/30 rounded-xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
            <p className="text-xs text-center text-gray-400 font-medium relative z-10">
              🚀 Demo Mode: Click "Access Command Center" to continue
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-8 text-sm text-gray-500 flex items-center justify-center gap-2"
        >
          <Lock size={14} className="text-space-cyan" />
          <span className="font-medium">Secured by Advanced Encryption Protocol</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
