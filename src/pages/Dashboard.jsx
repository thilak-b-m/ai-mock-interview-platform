import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Award, BarChart3, Clock, Code, FileText, Mic, TrendingUp } from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Button, Card, CardGrid } from '../components';

export const Dashboard = () => {
  const navigate = useNavigate();
  const profileName = localStorage.getItem('profileName') || 'Sarah';

  const performanceData = [
    { date: 'Mon', score: 75 },
    { date: 'Tue', score: 82 },
    { date: 'Wed', score: 78 },
    { date: 'Thu', score: 88 },
    { date: 'Fri', score: 85 },
    { date: 'Sat', score: 92 },
    { date: 'Sun', score: 89 },
  ];

  const recentInterviews = [
    { id: 1, title: 'Frontend Developer Interview', score: 92, date: '2 hours ago' },
    { id: 2, title: 'Coding Challenge - Algorithms', score: 88, date: '1 day ago' },
    { id: 3, title: 'HR Round - Behavioral', score: 85, date: '3 days ago' },
  ];

  const quickActions = [
    { icon: Mic, label: 'Start Interview', href: '/interview-setup' },
    { icon: Code, label: 'Practice Coding', href: '/coding-interview' },
    { icon: FileText, label: 'Analyze Resume', href: '/resume-analysis' },
    { icon: BarChart3, label: 'View Reports', href: '/analytics' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-left"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Welcome back, {profileName}!</h1>
          <p className="text-dark-300">You are 3 interviews away from your weekly goal. Keep practicing.</p>
        </motion.div>

        <CardGrid className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="flex items-center gap-4 text-left">
              <div className="p-4 bg-blue-600/20 rounded-lg">
                <TrendingUp className="text-primary" size={24} />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Average Score</p>
                <p className="text-3xl font-bold">87.5%</p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <Card className="flex items-center gap-4 text-left">
              <div className="p-4 bg-purple-600/20 rounded-lg">
                <Clock className="text-secondary" size={24} />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Total Hours</p>
                <p className="text-3xl font-bold">24.5</p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="flex items-center gap-4 text-left">
              <div className="p-4 bg-green-600/20 rounded-lg">
                <Award className="text-accent" size={24} />
              </div>
              <div>
                <p className="text-dark-400 text-sm">Interviews Done</p>
                <p className="text-3xl font-bold">12</p>
              </div>
            </Card>
          </motion.div>
        </CardGrid>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:col-span-2"
          >
            <Card>
              <h2 className="text-xl font-bold mb-6 gradient-text text-left">Weekly Performance</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.8)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#3B82F6"
                    dot={{ fill: '#3B82F6' }}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <h2 className="text-xl font-bold mb-6 gradient-text text-left">Quick Actions</h2>
              <div className="space-y-3">
                {quickActions.map((action) => (
                  <motion.button
                    key={action.href}
                    whileHover={{ x: 4 }}
                    onClick={() => navigate(action.href)}
                    className="w-full p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left flex items-center gap-3"
                  >
                    <action.icon size={20} className="text-primary" />
                    <span className="flex-1">{action.label}</span>
                    <span className="text-dark-400 text-sm">Open</span>
                  </motion.button>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-8"
        >
          <Card>
            <h2 className="text-xl font-bold mb-6 gradient-text text-left">Recent Interviews</h2>
            <div className="space-y-4">
              {recentInterviews.map((interview) => (
                <motion.button
                  key={interview.id}
                  whileHover={{ x: 4 }}
                  onClick={() => navigate('/results')}
                  className="w-full p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold">{interview.title}</p>
                      <p className="text-sm text-dark-400">{interview.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold gradient-text">{interview.score}%</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            <Button variant="secondary" className="w-full mt-4" onClick={() => navigate('/analytics')}>
              View All Interviews
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
