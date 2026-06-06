import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Camera, Download, LogOut, Mail, Plus, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Button, Card } from '../components';

export const Profile = ({ onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [saveMessage, setSaveMessage] = useState('');
  const [newSkill, setNewSkill] = useState('');
  const [profile, setProfile] = useState({
    name: localStorage.getItem('profileName') || 'Sarah Johnson',
    email: localStorage.getItem('profileEmail') || 'sarah@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    experience: '1-3 Years',
    bio: 'Passionate frontend developer focused on practical, polished user interfaces.',
  });
  const [skills, setSkills] = useState([
    'React',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'MongoDB',
    'REST API',
    'Problem Solving',
    'Communication',
  ]);
  const [preferences, setPreferences] = useState([
    { label: 'Email Notifications', enabled: true },
    { label: 'Interview Reminders', enabled: true },
    { label: 'Performance Updates', enabled: false },
    { label: 'Newsletter', enabled: true },
  ]);

  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleProfileChange = (field, value) => {
    setProfile((current) => ({ ...current, [field]: value }));
    setSaveMessage('');
  };

  const handleSave = () => {
    localStorage.setItem('profileName', profile.name);
    localStorage.setItem('profileEmail', profile.email);
    setSaveMessage('Profile saved.');
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    const cleanSkill = newSkill.trim();
    if (!cleanSkill || skills.includes(cleanSkill)) return;
    setSkills((current) => [...current, cleanSkill]);
    setNewSkill('');
  };

  const removeSkill = (skill) => {
    setSkills((current) => current.filter((item) => item !== skill));
  };

  const togglePreference = (label) => {
    setPreferences((current) =>
      current.map((pref) =>
        pref.label === label ? { ...pref, enabled: !pref.enabled } : pref,
      ),
    );
  };

  const handleLogout = () => {
    onLogout?.();
    navigate('/login');
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Card className="relative overflow-hidden">
            <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20"></div>

            <div className="px-6 pb-6 relative">
              <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-16 mb-6">
                <motion.div whileHover={{ scale: 1.05 }} className="relative">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold border-4 border-dark-900 cursor-pointer hover:shadow-lg hover:shadow-primary/30 transition-shadow">
                    {initials}
                  </div>
                  <button className="absolute bottom-0 right-0 p-2 bg-primary hover:bg-secondary rounded-full transition-colors" aria-label="Change avatar">
                    <Camera size={20} />
                  </button>
                </motion.div>

                <div className="flex-1 text-left">
                  <h1 className="text-3xl font-bold mb-1">{profile.name}</h1>
                  <p className="text-dark-300 mb-4">
                    Frontend Developer | {profile.location}
                  </p>

                  <div className="flex gap-3">
                    <a href="#" className="p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="LinkedIn">
                      <FaLinkedin size={20} className="text-primary" />
                    </a>
                    <a href="#" className="p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="GitHub">
                      <FaGithub size={20} className="text-primary" />
                    </a>
                    <a href={`mailto:${profile.email}`} className="p-2 hover:bg-white/10 rounded-lg transition-colors" aria-label="Email">
                      <Mail size={20} className="text-primary" />
                    </a>
                  </div>
                </div>

                <div className="hidden md:grid grid-cols-3 gap-8 text-center">
                  <div>
                    <p className="text-3xl font-bold gradient-text">12</p>
                    <p className="text-sm text-dark-400">Interviews</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold gradient-text">86</p>
                    <p className="text-sm text-dark-400">Avg Score</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold gradient-text">24.5</p>
                    <p className="text-sm text-dark-400">Hours</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-4 mb-8"
        >
          {['profile', 'skills', 'resume', 'settings'].map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-primary text-white'
                  : 'glass text-dark-300 hover:text-dark-50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <Card className="text-left">
                <h2 className="text-2xl font-bold gradient-text mb-6">Personal Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => handleProfileChange('name', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => handleProfileChange('email', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => handleProfileChange('phone', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Location</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => handleProfileChange('location', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Experience Level</label>
                    <select
                      value={profile.experience}
                      onChange={(e) => handleProfileChange('experience', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    >
                      <option>Fresher</option>
                      <option>1-3 Years</option>
                      <option>3-5 Years</option>
                      <option>5+ Years</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Bio</label>
                    <textarea
                      value={profile.bio}
                      onChange={(e) => handleProfileChange('bio', e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none h-32"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button onClick={handleSave}>Save Changes</Button>
                  {saveMessage && <p className="text-sm text-green-400">{saveMessage}</p>}
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'skills' && (
            <Card className="text-left">
              <h2 className="text-2xl font-bold gradient-text mb-6">Your Skills</h2>

              <div className="flex flex-wrap gap-3 mb-8">
                {skills.map((skill) => (
                  <motion.button
                    key={skill}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => removeSkill(skill)}
                    className="px-4 py-2 bg-primary/20 border border-primary/30 rounded-full text-sm flex items-center gap-2 cursor-pointer hover:border-primary/60 transition-colors"
                  >
                    {skill}
                    <X size={14} className="text-dark-400" />
                  </motion.button>
                ))}
              </div>

              <form onSubmit={handleAddSkill}>
                <label className="block text-sm font-medium mb-2">Add New Skill</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Enter a skill..."
                    className="flex-1 bg-white/5 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors"
                  />
                  <Button type="submit">
                    <Plus size={18} />
                    Add
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {activeTab === 'resume' && (
            <Card className="text-left">
              <h2 className="text-2xl font-bold gradient-text mb-6">Resume Management</h2>

              <div className="space-y-4">
                <div className="p-4 border-2 border-dashed border-white/20 rounded-lg hover:border-primary/50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Download size={24} className="text-primary" />
                      <div>
                        <p className="font-semibold">Sarah_Johnson_Resume.pdf</p>
                        <p className="text-sm text-dark-400">Uploaded 2 weeks ago</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-primary/20 hover:bg-primary/30 rounded-lg transition-colors text-sm">
                      View
                    </button>
                  </div>
                </div>
              </div>

              <Button variant="secondary" className="w-full mt-6" onClick={() => navigate('/resume-analysis')}>
                Analyze New Resume
              </Button>
            </Card>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <Card className="text-left">
                <h2 className="text-2xl font-bold gradient-text mb-6">Notifications</h2>

                <div className="space-y-4">
                  {preferences.map((pref) => (
                    <button
                      key={pref.label}
                      onClick={() => togglePreference(pref.label)}
                      className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-lg transition-colors text-left"
                    >
                      <span>{pref.label}</span>
                      <span className="relative w-12 h-7 bg-white/10 rounded-full">
                        <motion.span
                          className={`absolute w-6 h-6 rounded-full ${
                            pref.enabled ? 'bg-primary' : 'bg-dark-400'
                          }`}
                          animate={{ x: pref.enabled ? 20 : 2 }}
                          transition={{ type: 'spring', stiffness: 500 }}
                          style={{ top: 2 }}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </Card>

              <Card className="text-left">
                <h2 className="text-2xl font-bold text-red-400 mb-6">Account</h2>
                <p className="text-dark-300 mb-4">Use this to leave the demo session and return to login.</p>

                <Button variant="danger" onClick={handleLogout} className="w-full gap-2">
                  <LogOut size={20} />
                  Logout
                </Button>
              </Card>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
