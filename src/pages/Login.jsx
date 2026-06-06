import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { Button, Card } from '../components';

export const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const finishLogin = (profile) => {
    onLogin?.(profile);
    navigate('/dashboard');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    finishLogin({
      email: formData.email,
      name: formData.email.split('@')[0] || 'Candidate',
    });
  };

  const handleSocialLogin = (provider) => {
    finishLogin({
      email: `${provider.toLowerCase()}@interviewai.demo`,
      name: provider === 'Google' ? 'Google User' : 'GitHub User',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="w-full max-w-md"
      >
        <Card>
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-2">Welcome Back</h1>
            <p className="text-dark-400">Login to your InterviewAI account</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => handleSocialLogin('Google')}
              className="glass p-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
            >
              <FaGoogle size={20} />
              <span className="hidden md:inline text-sm">Google</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => handleSocialLogin('GitHub')}
              className="glass p-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
            >
              <FaGithub size={20} />
              <span className="hidden md:inline text-sm">GitHub</span>
            </motion.button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-dark-900 text-dark-400">Or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-primary" size={20} />
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-primary" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 pl-10 pr-12 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-dark-400 hover:text-primary transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" />
                <span>Remember me</span>
              </label>
              <motion.button
                whileHover={{ textDecoration: 'underline' }}
                type="button"
                onClick={() => navigate('/forgot-password')}
                className="text-primary hover:text-secondary transition-colors"
              >
                Forgot password?
              </motion.button>
            </div>

            <Button type="submit" className="w-full mt-6">
              Sign In
            </Button>
          </form>

          <p className="text-center text-dark-400 mt-6">
            Don't have an account?{' '}
            <motion.button
              whileHover={{ textDecoration: 'underline' }}
              onClick={() => navigate('/signup')}
              className="text-primary hover:text-secondary transition-colors font-semibold"
            >
              Sign up
            </motion.button>
          </p>
        </Card>
      </motion.div>
    </motion.div>
  );
};
