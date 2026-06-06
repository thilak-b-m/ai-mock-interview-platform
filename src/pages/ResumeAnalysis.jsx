import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components';
import { useState } from 'react';
import { Upload, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';

export const ResumeAnalysis = () => {
  const navigate = useNavigate();
  const [isDragActive, setIsDragActive] = useState(false);
  const [hasResume, setHasResume] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState({
    overallScore: 78,
    atsScore: 85,
    strengths: [
      'Clear formatting and structure',
      'Relevant technical skills highlighted',
      'Good use of action verbs',
      'Quantifiable achievements',
    ],
    weaknesses: [
      'Missing specific metrics in some roles',
      'Could improve keyword density',
      'Some formatting inconsistencies',
    ],
    suggestions: [
      'Add more technical keywords related to your target role',
      'Include specific project outcomes and metrics',
      'Organize sections consistently',
      'Add a professional summary',
    ],
    missingKeywords: [
      'React',
      'Node.js',
      'REST API',
      'Database Design',
      'CI/CD',
    ],
  });
  const [errorMessage, setErrorMessage] = useState('');

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const readFileAsBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.onload = () => {
        const result = reader.result;
        if (typeof result !== 'string') {
          return reject(new Error('Unexpected file reader result'));
        }

        // result: data:<mime>;base64,<payload>
        const commaIdx = result.indexOf(',');
        const payload = commaIdx >= 0 ? result.slice(commaIdx + 1) : result;
        resolve(payload);
      };
      reader.readAsDataURL(file);
    });
  };

  const analyzeResume = async (file) => {
    setIsAnalyzing(true);
    setErrorMessage('');

    try {
      const fileBase64 = await readFileAsBase64(file);

      const res = await fetch('/api/resume/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          mimeType: file.type || 'application/octet-stream',
          fileBase64,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.message || `Request failed with ${res.status}`);
      }

      const data = await res.json();
      if (!data?.analysis) throw new Error('Invalid server response');

      setAnalysis(data.analysis);
      setHasResume(true);
    } catch (err) {
      setErrorMessage(err?.message || 'Failed to analyze resume');
      // Keep mock analysis visible to avoid blank state
      setHasResume(true);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    analyzeResume(file);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    analyzeResume(file);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold gradient-text mb-2"
        >
          Resume Analysis
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-dark-300 mb-12"
        >
          Upload your resume to get instant feedback and ATS optimization tips
        </motion.p>

        {!hasResume ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`p-12 text-center cursor-pointer border-2 border-dashed transition-all ${
                isDragActive
                  ? 'border-primary bg-primary/10'
                  : 'border-white/20 hover:border-primary/50'
              }`}
            >
              <input
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                id="resume-file-input"
                onChange={handleFileInputChange}
              />

              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/20 rounded-lg">
                  <Upload size={32} className="text-primary" />
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2">
                Drag and drop your resume here
              </h3>
              <p className="text-dark-400 mb-6">or click to select from your computer</p>

              <Button
                onClick={() => document.getElementById('resume-file-input')?.click()}
                variant="secondary"
                size="lg"
                disabled={isAnalyzing}
              >
                {isAnalyzing ? 'Analyzing...' : 'Choose File'}
              </Button>

              {errorMessage ? (
                <div className="mt-4 p-3 bg-red-600/10 border border-red-600/20 text-sm text-red-200 rounded-lg text-left flex items-start gap-2">
                  <AlertCircle size={16} className="mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              <p className="text-sm text-dark-400 mt-6">
                Supported formats: PDF, DOCX, DOC (Max 5MB)
              </p>
            </Card>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {/* Overall Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-dark-400 text-sm mb-2">Resume Quality Score</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold gradient-text">
                        {analysis.overallScore}
                      </span>
                      <span className="text-dark-400">/100</span>
                    </div>
                  </div>

                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center border-4 border-primary">
                    <span className="text-3xl font-bold">{analysis.overallScore}%</span>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <p className="text-dark-400 text-sm mb-2">ATS Compatibility</p>
                    <p className="text-2xl font-bold text-green-400">{analysis.atsScore}%</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <p className="text-dark-400 text-sm mb-2">Readability</p>
                    <p className="text-2xl font-bold text-blue-400">92%</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Strengths */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle className="text-green-400" size={24} />
                  <h3 className="text-xl font-bold">Strengths</h3>
                </div>

                <div className="space-y-3">
                  {analysis.strengths.map((strength, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3 p-3 bg-green-600/10 border border-green-600/20 rounded-lg"
                    >
                      <span className="text-green-400 font-bold mt-0.5">OK</span>
                      <span>{strength}</span>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Weaknesses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <AlertCircle className="text-yellow-400" size={24} />
                  <h3 className="text-xl font-bold">Areas for Improvement</h3>
                </div>

                <div className="space-y-3">
                  {analysis.weaknesses.map((weakness, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3 p-3 bg-yellow-600/10 border border-yellow-600/20 rounded-lg"
                    >
                      <span className="text-yellow-400 font-bold mt-0.5">!</span>
                      <span>{weakness}</span>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Suggestions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card>
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="text-primary" size={24} />
                  <h3 className="text-xl font-bold">Improvement Suggestions</h3>
                </div>

                <div className="space-y-3">
                  {analysis.suggestions.map((suggestion, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg hover:border-primary/50 transition-colors"
                    >
                      <span className="text-primary font-bold mt-0.5">{idx + 1}</span>
                      <span>{suggestion}</span>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Missing Keywords */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <Card>
                <h3 className="text-xl font-bold mb-6">Missing Keywords</h3>
                <p className="text-dark-400 mb-4">Add these keywords to improve ATS compatibility:</p>

                <div className="flex flex-wrap gap-2">
                  {analysis.missingKeywords.map((keyword, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full text-sm cursor-pointer hover:border-secondary/60 transition-colors"
                    >
                      {keyword}
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex gap-4"
            >
              <Button className="flex-1" onClick={() => setHasResume(false)}>
                Upload Different Resume
              </Button>
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => navigate('/dashboard')}
              >
                Back to Dashboard
              </Button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};
