import { motion } from 'framer-motion';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-300 cursor-pointer flex items-center justify-center gap-2';

  const variants = {
    primary: 'btn-gradient text-white hover:shadow-lg hover:shadow-primary/50',
    secondary: 'glass text-dark-50 hover:bg-white/20',
    outline: 'border border-primary text-primary hover:bg-primary/10',
    danger: 'bg-red-600/80 text-white hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/50',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};
