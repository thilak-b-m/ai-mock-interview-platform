import { motion } from 'framer-motion';

export const Card = ({ children, className = '', hoverEffect = true, ...props }) => {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -4 } : {}}
      transition={{ duration: 0.3 }}
      className={`glass p-6 rounded-2xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const CardGrid = ({ children, className = '' }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {children}
    </div>
  );
};
