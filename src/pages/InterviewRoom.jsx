import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Mic, MicOff, Phone, Send, Video, VideoOff } from 'lucide-react';
import { Button, Card } from '../components';

export const InterviewRoom = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const settings = {
    role: state?.role || 'Frontend Developer',
    experience: state?.experience || '1-3 Years',
    type: state?.type || 'Technical Round',
    difficulty: state?.difficulty || 'Medium',
    duration: Number(state?.duration || 30),
  };

  const questions = useMemo(
    () => [
      `Tell me about your experience as a ${settings.role}.`,
      `What is one ${settings.difficulty.toLowerCase()} challenge you solved recently?`,
      `How would you explain a complex ${settings.type.toLowerCase()} concept to a teammate?`,
      'Describe a time you received feedback and improved your work.',
      'What questions would you ask before starting a new project?',
    ],
    [settings.difficulty, settings.role, settings.type],
  );

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [timer, setTimer] = useState(0);
  const [answer, setAnswer] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState([{ type: 'ai', text: questions[0] }]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    const cleanAnswer = answer.trim();
    if (!cleanAnswer || isThinking) return;

    const nextIndex = Math.min(questionIndex + 1, questions.length - 1);
    const isLastQuestion = questionIndex >= questions.length - 1;

    setMessages((current) => [...current, { type: 'user', text: cleanAnswer }]);
    setAnswer('');
    setIsThinking(true);

    setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          type: 'ai',
          text: isLastQuestion
            ? 'Nice work. I have enough context now. You can end the interview to see your report.'
            : questions[nextIndex],
        },
      ]);
      setQuestionIndex(nextIndex);
      setIsThinking(false);
    }, 800);
  };

  const handleEndInterview = () => {
    const answeredCount = messages.filter((message) => message.type === 'user').length;
    navigate('/results', {
      state: {
        settings,
        elapsedSeconds: timer,
        answeredCount,
      },
    });
  };

  const progress = Math.min((timer / (settings.duration * 60)) * 100, 100);
  const currentQuestion =
    messages.findLast?.((message) => message.type === 'ai')?.text ||
    messages.filter((message) => message.type === 'ai').at(-1)?.text ||
    questions[questionIndex];

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-4">
          {[
            ['Role', settings.role],
            ['Type', settings.type],
            ['Difficulty', settings.difficulty],
            ['Duration', `${settings.duration} min`],
          ].map(([label, value]) => (
            <div key={label} className="glass-sm px-4 py-3 text-left">
              <p className="text-xs uppercase tracking-wider text-dark-400">{label}</p>
              <p className="font-semibold">{value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 animate-pulse" />
                <motion.div
                  animate={{ scale: isThinking ? [1, 1.05, 1] : 1 }}
                  transition={{ duration: 1, repeat: isThinking ? Infinity : 0 }}
                  className="h-28 w-28 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold shadow-lg shadow-primary/20"
                >
                  AI
                </motion.div>

                {!isMuted && (
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-1">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [8, 24, 8] }}
                        transition={{
                          duration: 0.6,
                          delay: i * 0.1,
                          repeat: Infinity,
                        }}
                        className="w-1 bg-primary rounded-full"
                      />
                    ))}
                  </div>
                )}

                <div className="absolute top-4 right-4 glass px-4 py-2 rounded-lg">
                  <p className="text-lg font-semibold">{formatTime(timer)}</p>
                </div>

                <div className="absolute left-4 right-4 bottom-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-secondary"
                    animate={{ width: `${progress}%` }}
                  />
                </div>

                <div className="absolute top-4 left-4 glass px-4 py-2 rounded-lg flex items-center gap-2">
                  <motion.span
                    animate={{ opacity: isThinking ? [1, 0.5, 1] : 1 }}
                    transition={{ duration: 1, repeat: isThinking ? Infinity : 0 }}
                    className="w-2 h-2 bg-green-500 rounded-full"
                  />
                  <span className="text-sm">{isThinking ? 'AI is thinking' : 'AI is ready'}</span>
                </div>
              </div>

              <div className="p-6 flex flex-wrap items-center justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-4 rounded-full ${
                    isMuted
                      ? 'bg-red-600/20 border border-red-600'
                      : 'bg-primary/20 border border-primary'
                  }`}
                  aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
                >
                  {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsVideoOff(!isVideoOff)}
                  className={`p-4 rounded-full ${
                    isVideoOff
                      ? 'bg-red-600/20 border border-red-600'
                      : 'bg-secondary/20 border border-secondary'
                  }`}
                  aria-label={isVideoOff ? 'Turn camera on' : 'Turn camera off'}
                >
                  {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
                </motion.button>

                <Button variant="danger" onClick={handleEndInterview} className="gap-2">
                  <Phone size={20} />
                  End Interview
                </Button>
              </div>

              <div className="px-6 py-4 border-t border-white/10 text-left">
                <p className="text-sm text-dark-400 mb-2">Current Question</p>
                <p className="text-lg font-semibold">{currentQuestion}</p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <Card className="flex-1 flex flex-col">
              <h3 className="text-lg font-bold gradient-text mb-4">Transcript</h3>

              <div className="flex-1 space-y-4 overflow-y-auto mb-4 max-h-96 pr-1">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={`${msg.type}-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs p-3 rounded-lg text-left ${
                        msg.type === 'user'
                          ? 'bg-primary/20 border border-primary'
                          : 'bg-white/5 border border-white/10'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type your answer..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 bg-white/5 border border-white/10 px-4 py-2 rounded-lg focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSendMessage}
                    disabled={!answer.trim() || isThinking}
                    className="p-2 bg-primary hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                    aria-label="Send answer"
                  >
                    <Send size={20} />
                  </motion.button>
                </div>

                <div className="flex items-start gap-2 p-3 bg-yellow-600/10 border border-yellow-600/30 rounded-lg text-sm text-yellow-300 text-left">
                  <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                  <span>Answer naturally. This demo advances questions based on your typed responses.</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
