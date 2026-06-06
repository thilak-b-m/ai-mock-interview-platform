import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Award, BarChart3, Calendar, Clock, Download, Mic } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Button, Card } from '../components';

const allPerformanceData = [
  { date: 'May 1', score: 72 },
  { date: 'May 5', score: 75 },
  { date: 'May 10', score: 78 },
  { date: 'May 15', score: 82 },
  { date: 'May 20', score: 85 },
  { date: 'May 25', score: 88 },
  { date: 'May 30', score: 86 },
];

export const Analytics = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState('month');
  const [exportMessage, setExportMessage] = useState('');

  const performanceData = useMemo(() => {
    if (dateRange === 'week') return allPerformanceData.slice(-4);
    if (dateRange === 'year') {
      return [
        { date: 'Jan', score: 68 },
        { date: 'Feb', score: 72 },
        { date: 'Mar', score: 77 },
        { date: 'Apr', score: 83 },
        { date: 'May', score: 86 },
      ];
    }
    return allPerformanceData;
  }, [dateRange]);

  const skillsData = [
    { skill: 'Communication', score: 85 },
    { skill: 'Technical', score: 92 },
    { skill: 'Problem Solving', score: 88 },
    { skill: 'Confidence', score: 80 },
    { skill: 'Coding', score: 90 },
  ];

  const interviewData = [
    { type: 'Technical', count: 5 },
    { type: 'HR', count: 3 },
    { type: 'Coding', count: 4 },
  ];

  const colors = ['#3B82F6', '#8B5CF6', '#10B981'];

  const interviewHistory = [
    {
      id: 1,
      title: 'Frontend Developer - Technical',
      score: 92,
      date: '2 hours ago',
      skills: ['React', 'CSS', 'JavaScript'],
    },
    {
      id: 2,
      title: 'Coding Challenge - Algorithms',
      score: 88,
      date: '1 day ago',
      skills: ['Algorithms', 'Data Structures'],
    },
    {
      id: 3,
      title: 'HR Round - Behavioral',
      score: 85,
      date: '3 days ago',
      skills: ['Communication', 'Leadership'],
    },
    {
      id: 4,
      title: 'System Design Round',
      score: 82,
      date: '1 week ago',
      skills: ['Architecture', 'Scalability'],
    },
  ];

  const stats = [
    { label: 'Total Interviews', value: '12', icon: Mic },
    { label: 'Average Score', value: '86%', icon: BarChart3 },
    { label: 'Total Hours', value: '24.5', icon: Clock },
    { label: 'Best Score', value: '95%', icon: Award },
  ];

  const handleExport = () => {
    setExportMessage('Analytics export prepared.');
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-12 text-left"
        >
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Analytics Dashboard</h1>
            <p className="text-dark-300">Track your interview preparation progress.</p>
          </div>

          <div className="flex gap-2">
            {['week', 'month', 'year'].map((range) => (
              <motion.button
                key={range}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  dateRange === range
                    ? 'bg-primary text-white'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="flex items-center gap-4 text-left">
                <div className="rounded-lg bg-primary/20 p-3 text-primary">
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-dark-400 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card>
              <h2 className="text-xl font-bold gradient-text mb-6 text-left">Performance Trends</h2>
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
                    dot={{ fill: '#3B82F6', r: 4 }}
                    strokeWidth={2}
                    name="Score"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <Card>
              <h2 className="text-xl font-bold gradient-text mb-6 text-left">Interview Types</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={interviewData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => entry.type}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {colors.map((color) => (
                      <Cell key={color} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12"
        >
          <Card>
            <h2 className="text-xl font-bold gradient-text mb-6 text-left">Skills Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={skillsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="skill" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                />
                <Bar dataKey="score" fill="#8B5CF6" name="Score" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-2xl font-bold gradient-text text-left">Interview History</h2>
            <div className="flex items-center gap-3">
              {exportMessage && <span className="text-sm text-primary">{exportMessage}</span>}
              <Button variant="secondary" size="sm" className="gap-2" onClick={handleExport}>
                <Download size={18} />
                Export
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            {interviewHistory.map((interview, idx) => (
              <motion.div
                key={interview.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + idx * 0.05 }}
              >
                <Card>
                  <button
                    onClick={() => navigate('/results')}
                    className="w-full flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-left"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{interview.title}</h3>
                        <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded">
                          {interview.score}%
                        </span>
                      </div>

                      <div className="flex flex-col gap-3 text-sm text-dark-400 md:flex-row md:items-center">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          {interview.date}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {interview.skills.map((skill) => (
                            <span key={skill} className="px-2 py-1 bg-white/5 rounded text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <span className="text-primary hover:text-secondary transition-colors">Open</span>
                  </button>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
