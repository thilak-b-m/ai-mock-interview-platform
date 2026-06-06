import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button, Footer } from '../components';
import { Mic, Code, FileText, Award, Zap, Users, TrendingUp } from 'lucide-react';

export const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Mic,
      title: 'AI Voice Interview',
      description: 'Practice real-time voice conversations with an AI interviewer that adapts to your responses.',
    },
    {
      icon: Code,
      title: 'Coding Interview',
      description: 'Solve coding problems with real-time feedback and run test cases instantly.',
    },
    {
      icon: FileText,
      title: 'Resume Analysis',
      description: 'Get ATS-optimized resume feedback and improve your chances of getting interviews.',
    },
    {
      icon: Award,
      title: 'Detailed Feedback',
      description: 'Receive comprehensive feedback on communication, technical skills, and more.',
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description: 'Monitor your progress with detailed analytics and improvement suggestions.',
    },
    {
      icon: Users,
      title: 'Interview History',
      description: 'Access all your past interview sessions and track your growth over time.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Software Engineer at Google',
      content:
        'InterviewAI helped me practice real interview scenarios. The feedback was invaluable!',
    },
    {
      name: 'Mike Chen',
      role: 'Product Manager at Meta',
      content:
        'The AI interviewer is incredibly realistic. It prepared me perfectly for my interviews.',
    },
    {
      name: 'Alex Rodriguez',
      role: 'Data Scientist at Amazon',
      content:
        'Loved the coding interview section. The real-time feedback helped me improve my problem-solving.',
    },
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$9',
      description: 'For those just getting started',
      features: ['3 interviews per month', 'Basic feedback', 'Limited resume analysis'],
    },
    {
      name: 'Professional',
      price: '$29',
      description: 'For serious job seekers',
      features: ['Unlimited interviews', 'Detailed feedback', 'Resume optimization', 'Analytics dashboard'],
      popular: true,
    },
    {
      name: 'Premium',
      price: '$99',
      description: 'For maximum preparation',
      features: ['Everything in Professional', 'Priority support', 'Mock interview scheduling', '1-on-1 coaching'],
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen pt-32 pb-20 px-6 flex flex-col justify-center"
      >
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
              Ace Your Next Interview with AI
            </h1>
            <p className="text-xl text-dark-300 mb-12 max-w-2xl mx-auto">
              Practice technical and HR interviews with an AI interviewer that speaks, listens, and provides instant feedback.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center mb-16">
              <Button
                size="lg"
                onClick={() => navigate('/interview-setup')}
              >
                <Zap size={20} />
                Start Free Interview
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/signup')}
              >
                Watch Demo
              </Button>
            </div>
          </motion.div>

          {/* Floating Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-20"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="glass p-6 rounded-xl"
              >
                <feature.icon className="text-primary mb-3" size={28} />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-dark-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16 gradient-text"
          >
            Why Choose InterviewAI?
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                    <feature.icon className="text-white" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-dark-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20 px-6 bg-white/5 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16 gradient-text"
          >
            Loved by Job Seekers
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-xl"
              >
                <p className="text-dark-300 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">
                    {testimonial.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')}
                  </span>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-dark-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-16 gradient-text"
          >
            Simple, Transparent Pricing
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`glass p-8 rounded-xl relative ${
                  plan.popular ? 'ring-2 ring-primary md:scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-secondary px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-dark-400 text-sm mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-dark-400">/month</span>
                </div>

                <Button
                  variant={plan.popular ? 'primary' : 'secondary'}
                  className="w-full mb-8"
                  onClick={() => navigate('/signup')}
                >
                  Get Started
                </Button>

                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="py-20 px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6 gradient-text">
            Ready to Ace Your Interview?
          </h2>
          <p className="text-xl text-dark-300 mb-8 max-w-2xl mx-auto">
            Join thousands of job seekers who've successfully prepared with InterviewAI.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/signup')}
          >
            Start Your Free Interview Today
          </Button>
        </motion.div>
      </motion.section>

      <Footer />
    </div>
  );
};
