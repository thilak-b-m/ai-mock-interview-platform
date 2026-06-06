import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail } from 'lucide-react';
import { Button, Card } from '../components';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('email');
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    code: '',
    password: '',
    confirmPassword: '',
  });

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setMessage('Demo reset code sent: 123456');
    setStep('code');
  };

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    setMessage('');
    setStep('reset');
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }
    setMessage('Password reset complete. Redirecting to login...');
    setTimeout(() => navigate('/login'), 700);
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
          <motion.button
            whileHover={{ x: -4 }}
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 text-primary hover:text-secondary transition-colors mb-6"
          >
            <ChevronLeft size={20} />
            <span>Back to Login</span>
          </motion.button>

          {message && (
            <p className="mb-6 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary">
              {message}
            </p>
          )}

          {step === 'email' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8">
                <h1 className="text-4xl font-bold gradient-text mb-2">Reset Password</h1>
                <p className="text-dark-400">Enter your email to receive a reset code.</p>
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-4">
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

                <Button type="submit" className="w-full">
                  Send Reset Code
                </Button>
              </form>
            </motion.div>
          )}

          {step === 'code' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8">
                <h1 className="text-4xl font-bold gradient-text mb-2">Verify Code</h1>
                <p className="text-dark-400">Enter the code sent to {formData.email}.</p>
              </div>

              <form onSubmit={handleCodeSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Verification Code</label>
                  <input
                    type="text"
                    placeholder="123456"
                    maxLength="6"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors text-center text-2xl tracking-widest"
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Verify Code
                </Button>

                <p className="text-center text-sm text-dark-400">
                  Didn't receive the code?{' '}
                  <motion.button
                    whileHover={{ textDecoration: 'underline' }}
                    type="button"
                    onClick={() => setMessage('Demo reset code sent again: 123456')}
                    className="text-primary hover:text-secondary transition-colors"
                  >
                    Resend
                  </motion.button>
                </p>
              </form>
            </motion.div>
          )}

          {step === 'reset' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8">
                <h1 className="text-4xl font-bold gradient-text mb-2">Create New Password</h1>
                <p className="text-dark-400">Enter your new password.</p>
              </div>

              <form onSubmit={handleResetSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">New Password</label>
                  <input
                    type="password"
                    placeholder="New password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Confirm Password</label>
                  <input
                    type="password"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Reset Password
                </Button>
              </form>
            </motion.div>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
};
