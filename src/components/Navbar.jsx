import { motion } from 'framer-motion';
import { Menu, Bell, LogOut, User, Settings } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Navbar = ({ isAuthenticated, onMenuClick, onLogout }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const notifications = [
    { id: 1, message: 'Your interview feedback is ready', time: '2 hours ago' },
    { id: 2, message: 'New interview opportunity', time: '5 hours ago' },
    { id: 3, message: 'Resume analyzed successfully', time: '1 day ago' },
  ];

  const goTo = (path) => {
    setShowNotifications(false);
    setShowUserMenu(false);
    navigate(path);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass fixed top-0 left-0 right-0 z-40 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate('/')}
          className="cursor-pointer"
        >
          <h1 className="text-2xl font-bold gradient-text">InterviewAI</h1>
        </motion.div>

        {/* Center Navigation */}
        {isAuthenticated && (
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => goTo('/dashboard')} className="hover:text-primary transition-colors">
              Dashboard
            </button>
            <button onClick={() => goTo('/interview-setup')} className="hover:text-primary transition-colors">
              Interview
            </button>
            <button onClick={() => goTo('/analytics')} className="hover:text-primary transition-colors">
              Analytics
            </button>
          </div>
        )}

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {isAuthenticated && (
            <>
              {/* Notifications */}
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
                </motion.button>

                {/* Notification Dropdown */}
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 mt-2 w-80 glass rounded-xl overflow-hidden"
                  >
                    <div className="p-4 border-b border-white/10">
                      <h3 className="font-semibold">Notifications</h3>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.map((notif) => (
                        <motion.div
                          key={notif.id}
                          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                          className="p-4 border-b border-white/5 cursor-pointer"
                        >
                          <p className="text-sm">{notif.message}</p>
                          <p className="text-xs text-dark-400 mt-1">{notif.time}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* User Menu */}
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center"
                >
                  <User size={20} />
                </motion.button>

                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 mt-2 w-48 glass rounded-xl overflow-hidden"
                  >
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                      onClick={() => goTo('/profile')}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <User size={18} />
                      <span>Profile</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                      onClick={() => goTo('/profile')}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer border-t border-white/10"
                    >
                      <Settings size={18} />
                      <span>Settings</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                      onClick={() => {
                        onLogout?.();
                        navigate('/login');
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors border-t border-white/10 text-red-400"
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </>
          )}

          {!isAuthenticated && (
            <div className="hidden md:flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate('/login')}
                className="px-6 py-2 text-primary hover:text-secondary transition-colors"
              >
                Login
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate('/signup')}
                className="btn-gradient text-white px-6 py-2 rounded-lg"
              >
                Sign Up
              </motion.button>
            </div>
          )}

          {/* Mobile Menu */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={onMenuClick}
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};
