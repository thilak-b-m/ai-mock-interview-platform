import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const InterviewSetup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState({
    role: '',
    experience: '',
    type: '',
    difficulty: '',
    duration: '30',
  });

  const roles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Data Analyst',
    'Machine Learning Engineer',
    'Software Engineer',
  ];

  const experiences = ['Fresher', '1-3 Years', '3-5 Years', '5+ Years'];

  const types = ['HR Round', 'Technical Round', 'Coding Round', 'System Design'];

  const difficulties = ['Easy', 'Medium', 'Hard'];

  const durations = ['15', '30', '45', '60'];

  const steps = [
    { title: 'Select Role', items: roles, key: 'role' },
    { title: 'Experience Level', items: experiences, key: 'experience' },
    { title: 'Interview Type', items: types, key: 'type' },
    { title: 'Difficulty', items: difficulties, key: 'difficulty' },
  ];

  const handleSelect = (value) => {
    setSelections((current) => ({
      ...current,
      [steps[step].key]: value,
    }));

    if (step < steps.length - 1) {
      setStep((currentStep) => currentStep + 1);
    } else {
      setStep(steps.length);
    }
  };

  const handleNext = () => {
    if (step < steps.length) {
      setStep((currentStep) => currentStep + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep((currentStep) => currentStep - 1);
    }
  };

  const currentStep = steps[step];
  const isStepComplete = currentStep ? selections[currentStep.key] !== '' : true;

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-4xl font-bold gradient-text">Setup Your Interview</h1>
            <span className="text-dark-400">
              Step {step + 1} of {steps.length + 1}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / (steps.length + 1)) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-primary to-secondary"
            />
          </div>
        </motion.div>

        {/* Steps */}
        {step < steps.length && (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <h2 className="text-3xl font-bold gradient-text mb-8">{steps[step].title}</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {steps[step].items.map((item, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(item)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      selections[steps[step].key] === item
                        ? 'border-primary bg-primary/10'
                        : 'border-white/10 bg-white/5 hover:border-primary/50'
                    }`}
                  >
                    <p className="font-semibold">{item}</p>
                  </motion.button>
                ))}
              </div>

              <div className="flex gap-3">
                {step > 0 && (
                  <Button variant="secondary" onClick={handleBack} className="flex-1">
                    <ChevronLeft size={20} />
                    Back
                  </Button>
                )}
                <Button
                  disabled={!isStepComplete}
                  onClick={handleNext}
                  className="flex-1"
                >
                  {step === steps.length - 1 ? 'Duration' : 'Continue'}
                  <ChevronRight size={20} />
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Duration Step */}
        {step === steps.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <h2 className="text-3xl font-bold gradient-text mb-8">Interview Duration</h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {durations.map((duration) => (
                  <motion.button
                    key={duration}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelections({ ...selections, duration })}
                    className={`p-4 rounded-lg border-2 transition-all text-center ${
                      selections.duration === duration
                        ? 'border-primary bg-primary/10'
                        : 'border-white/10 bg-white/5 hover:border-primary/50'
                    }`}
                  >
                    <p className="text-2xl font-bold">{duration}</p>
                    <p className="text-sm text-dark-400">minutes</p>
                  </motion.button>
                ))}
              </div>

              {/* Summary */}
              <div className="glass-sm p-6 rounded-lg mb-8">
                <h3 className="font-semibold mb-4">Interview Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-dark-400">Position:</span>
                    <span className="font-semibold">{selections.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-400">Experience:</span>
                    <span className="font-semibold">{selections.experience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-400">Type:</span>
                    <span className="font-semibold">{selections.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-400">Difficulty:</span>
                    <span className="font-semibold">{selections.difficulty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-400">Duration:</span>
                    <span className="font-semibold">{selections.duration} minutes</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => navigate('/interview-room', { state: selections })}
                className="w-full"
              >
                Start Interview
              </Button>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};
