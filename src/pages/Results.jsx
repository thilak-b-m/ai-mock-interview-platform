import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, RotateCcw, Share2 } from 'lucide-react';
import { Button, Card } from '../components';

export const Results = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [actionMessage, setActionMessage] = useState('');

  const settings = state?.settings || {
    role: 'Frontend Developer',
    type: 'Technical Round',
    difficulty: 'Medium',
    duration: 30,
  };
  const answeredCount = state?.answeredCount || 4;
  const overallScore = state?.codingScore || Math.min(95, 78 + answeredCount * 3);
  const elapsedSeconds = state?.elapsedSeconds || 1725;

  const scores = [
    { label: 'Communication', score: Math.min(95, overallScore - 1), gradient: ['#3B82F6', '#06B6D4'] },
    { label: 'Technical Skills', score: Math.min(98, overallScore + 5), gradient: ['#8B5CF6', '#EC4899'] },
    { label: 'Problem Solving', score: Math.min(96, overallScore + 2), gradient: ['#10B981', '#34D399'] },
    { label: 'Confidence', score: Math.max(70, overallScore - 6), gradient: ['#F59E0B', '#F97316'] },
  ];

  const feedback = {
    summary:
      `Strong ${settings.type.toLowerCase()} session for a ${settings.role} role. Your responses showed structure, relevant examples, and a clear path for improvement.`,
    strengths: [
      'Clear articulation of thought process',
      'Good understanding of core interview concepts',
      'Relevant examples connected to the target role',
      'Steady pacing across the session',
    ],
    improvements: [
      'Add more measurable outcomes to project examples',
      'Call out edge cases before jumping into solutions',
      'Use shorter summaries after longer answers',
    ],
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDownload = () => {
    setActionMessage('Report prepared for download.');
  };

  const handleShare = async () => {
    const text = `I scored ${overallScore}/100 on my InterviewAI mock interview.`;
    if (navigator.share) {
      await navigator.share({ title: 'InterviewAI Results', text });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setActionMessage('Result copied to clipboard.');
    } else {
      setActionMessage(text);
    }
  };

  const CircularProgress = ({ score, label, gradient, index }) => {
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;
    const gradientId = `score-gradient-${index}`;

    return (
      <div className="flex flex-col items-center">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="8"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="8"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1, delay: 0.2 }}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={gradient[0]} />
                <stop offset="100%" stopColor={gradient[1]} />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl font-bold">{score}</p>
              <p className="text-xs text-dark-400">/100</p>
            </div>
          </div>
        </div>

        <p className="text-center font-semibold mt-4">{label}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold gradient-text mb-2">Interview Complete</h1>
          <p className="text-dark-300">Here is your detailed performance analysis.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <Card>
            <div className="text-center">
              <p className="text-dark-400 mb-4">Overall Interview Score</p>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center border-4 border-primary"
              >
                <div className="text-center">
                  <p className="text-5xl font-bold gradient-text">{overallScore}</p>
                  <p className="text-dark-400">/100</p>
                </div>
              </motion.div>

              <p className="text-xl font-semibold text-green-400 mb-6">
                Excellent Performance
              </p>

              <div className="flex flex-col gap-4 justify-center sm:flex-row">
                <Button variant="secondary" className="gap-2" onClick={handleDownload}>
                  <Download size={20} />
                  Download PDF Report
                </Button>
                <Button variant="outline" className="gap-2" onClick={handleShare}>
                  <Share2 size={20} />
                  Share Results
                </Button>
              </div>
              {actionMessage && <p className="mt-4 text-sm text-primary">{actionMessage}</p>}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold gradient-text mb-8 text-left">Score Breakdown</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {scores.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
              >
                <Card className="flex flex-col items-center">
                  <CircularProgress
                    score={item.score}
                    label={item.label}
                    gradient={item.gradient}
                    index={idx}
                  />
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="lg:col-span-2"
          >
            <Card className="text-left">
              <h3 className="text-xl font-bold gradient-text mb-6">AI Feedback Summary</h3>
              <p className="text-dark-300 leading-relaxed">{feedback.summary}</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="text-left">
              <h3 className="font-semibold mb-6">Interview Details</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-dark-400">Position</p>
                  <p className="font-semibold">{settings.role}</p>
                </div>
                <div>
                  <p className="text-dark-400">Duration</p>
                  <p className="font-semibold">{formatTime(elapsedSeconds)} minutes</p>
                </div>
                <div>
                  <p className="text-dark-400">Type</p>
                  <p className="font-semibold">{settings.type}</p>
                </div>
                <div>
                  <p className="text-dark-400">Difficulty</p>
                  <p className="font-semibold">{settings.difficulty}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <Card className="text-left">
              <h3 className="text-xl font-bold text-green-400 mb-6">Strengths</h3>

              <div className="space-y-3">
                {feedback.strengths.map((strength, idx) => (
                  <motion.div
                    key={strength}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="flex gap-3 p-3 bg-green-600/10 border border-green-600/20 rounded-lg"
                  >
                    <span className="text-green-400 font-bold">OK</span>
                    <span>{strength}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <Card className="text-left">
              <h3 className="text-xl font-bold text-yellow-400 mb-6">
                Areas for Improvement
              </h3>

              <div className="space-y-3">
                {feedback.improvements.map((improvement, idx) => (
                  <motion.div
                    key={improvement}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="flex gap-3 p-3 bg-yellow-600/10 border border-yellow-600/20 rounded-lg"
                  >
                    <span className="text-yellow-400 font-bold">{idx + 1}</span>
                    <span>{improvement}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <Button onClick={() => navigate('/interview-setup')} className="gap-2">
            <RotateCcw size={20} />
            Try Another Interview
          </Button>
          <Button variant="secondary" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </motion.div>
      </div>
    </div>
  );
};
