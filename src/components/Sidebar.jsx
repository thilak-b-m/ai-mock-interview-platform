import { motion } from 'framer-motion';
import { Home, Mic, Code, FileText, BarChart3, User, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Sidebar = ({ isOpen, onClose, isAuthenticated }) => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Home, label: 'Dashboard', href: '/dashboard' },
    { icon: Mic, label: 'Interview', href: '/interview-setup' },
    { icon: Code, label: 'Coding Practice', href: '/coding-interview' },
    { icon: FileText, label: 'Resume Analysis', href: '/resume-analysis' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    { icon: User, label: 'Profile', href: '/profile' },
  ];

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: isOpen ? 0 : -300 }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-0 h-screen w-64 glass z-50 pt-20 px-4 overflow-y-auto"
    >
      <button
        onClick={onClose}
        className="md:hidden absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
      >
        <X size={24} />
      </button>

      {isAuthenticated && (
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <motion.button
              key={item.href}
              whileHover={{ x: 10 }}
              onClick={() => {
                navigate(item.href);
                onClose();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors text-left"
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </motion.button>
          ))}
        </nav>
      )}
    </motion.div>
  );
};
