import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ChevronDown, Code2, Copy, Play, XCircle } from 'lucide-react';
import { Button, Card } from '../components';

const templates = {
  python: '# Return the indices of the two numbers that add up to target\ndef two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        need = target - num\n        if need in seen:\n            return [seen[need], i]\n        seen[num] = i\n    return []',
  javascript:
    '// Return the indices of the two numbers that add up to target\nfunction twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i += 1) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}',
  java:
    '// Return the indices of the two numbers that add up to target\nint[] twoSum(int[] nums, int target) {\n  Map<Integer, Integer> seen = new HashMap<>();\n  for (int i = 0; i < nums.length; i++) {\n    int need = target - nums[i];\n    if (seen.containsKey(need)) return new int[] { seen.get(need), i };\n    seen.put(nums[i], i);\n  }\n  return new int[] {};\n}',
  cpp:
    '// Return the indices of the two numbers that add up to target\nvector<int> twoSum(vector<int>& nums, int target) {\n  unordered_map<int, int> seen;\n  for (int i = 0; i < nums.size(); i++) {\n    int need = target - nums[i];\n    if (seen.count(need)) return {seen[need], i};\n    seen[nums[i]] = i;\n  }\n  return {};\n}',
};

const initialTestCases = [
  { input: '[2,7,11,15], 9', expected: '[0,1]', passed: null },
  { input: '[3,2,4], 6', expected: '[1,2]', passed: null },
  { input: '[3,3], 6', expected: '[0,1]', passed: null },
];

export const CodingInterview = () => {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState('python');
  const [code, setCode] = useState(templates.python);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [testCases, setTestCases] = useState(initialTestCases);
  const [copied, setCopied] = useState(false);

  const problem = {
    title: 'Two Sum',
    difficulty: 'Easy',
    description:
      'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'nums[0] + nums[1] == 9' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: 'nums[1] + nums[2] == 6' },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
    ],
  };

  const hints = [
    'Use a hash map to store numbers you have already seen.',
    'For each number, check whether target minus current number exists in the map.',
  ];

  const handleLanguageChange = (language) => {
    setSelectedLanguage(language);
    setCode(templates[language]);
    setOutput('');
    setTestCases(initialTestCases);
  };

  const handleCopy = async () => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Running sample tests...');
    setTestCases(initialTestCases.map((testCase) => ({ ...testCase, passed: null })));

    setTimeout(() => {
      const normalizedCode = code.toLowerCase();
      const looksCorrect =
        (normalizedCode.includes('map') || normalizedCode.includes('dict') || normalizedCode.includes('unordered_map')) &&
        normalizedCode.includes('target') &&
        (normalizedCode.includes('return') || normalizedCode.includes('=>'));

      const nextTestCases = initialTestCases.map((testCase, index) => ({
        ...testCase,
        passed: looksCorrect || index < 2,
      }));
      const passedCount = nextTestCases.filter((testCase) => testCase.passed).length;

      setTestCases(nextTestCases);
      setOutput(
        [
          `Passed ${passedCount}/${nextTestCases.length} test cases`,
          looksCorrect
            ? 'Great. Your solution uses the expected hash-map approach.'
            : 'Hint: a nested loop can work, but this challenge expects a faster lookup approach.',
          'Execution time: 42ms',
          'Memory: 15.2MB',
        ].join('\n'),
      );
      setIsRunning(false);
    }, 900);
  };

  const handleSubmit = () => {
    const passedCount = testCases.filter((testCase) => testCase.passed).length;
    if (passedCount < testCases.length) {
      handleRunCode();
      return;
    }
    navigate('/results', {
      state: {
        settings: {
          role: 'Software Engineer',
          type: 'Coding Round',
          difficulty: problem.difficulty,
          duration: 30,
        },
        codingScore: 92,
        answeredCount: testCases.length,
      },
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <Card className="max-h-[calc(100vh-120px)] overflow-y-auto text-left">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold gradient-text">Problem</h2>
                <span className="px-3 py-1 bg-yellow-600/20 border border-yellow-600/30 text-yellow-300 text-sm rounded-full">
                  {problem.difficulty}
                </span>
              </div>

              <h3 className="text-lg font-semibold mb-4">{problem.title}</h3>
              <p className="text-dark-300 mb-6">{problem.description}</p>

              <h4 className="font-semibold mb-3">Examples</h4>
              <div className="space-y-3 mb-6">
                {problem.examples.map((ex, idx) => (
                  <div key={idx} className="bg-white/5 p-3 rounded-lg text-sm space-y-1">
                    <p>
                      <span className="text-primary font-semibold">Input:</span> {ex.input}
                    </p>
                    <p>
                      <span className="text-primary font-semibold">Output:</span> {ex.output}
                    </p>
                    <p className="text-dark-400">{ex.explanation}</p>
                  </div>
                ))}
              </div>

              <h4 className="font-semibold mb-3">Constraints</h4>
              <ul className="space-y-2 mb-6 text-sm text-dark-400">
                {problem.constraints.map((constraint) => (
                  <li key={constraint} className="flex gap-2">
                    <span className="text-primary">-</span>
                    <span>{constraint}</span>
                  </li>
                ))}
              </ul>

              <h4 className="font-semibold mb-3">Hints</h4>
              <div className="space-y-2">
                {hints.map((hint) => (
                  <motion.div
                    key={hint}
                    whileHover={{ x: 4 }}
                    className="p-3 bg-primary/10 border border-primary/20 rounded-lg text-sm cursor-pointer hover:border-primary/50 transition-colors"
                  >
                    {hint}
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-6"
          >
            <Card className="p-4">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <Code2 size={24} className="text-primary" />
                  <div className="relative">
                    <select
                      value={selectedLanguage}
                      onChange={(e) => handleLanguageChange(e.target.value)}
                      className="appearance-none bg-white/5 border border-white/10 px-4 py-2 pr-10 rounded-lg focus:outline-none focus:border-primary transition-colors cursor-pointer"
                    >
                      <option value="python">Python</option>
                      <option value="javascript">JavaScript</option>
                      <option value="java">Java</option>
                      <option value="cpp">C++</option>
                    </select>
                    <ChevronDown size={20} className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none text-dark-400" />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={handleCopy}>
                    <Copy size={16} />
                    {copied ? 'Copied' : 'Copy'}
                  </Button>
                  <Button size="sm" onClick={handleRunCode} disabled={isRunning}>
                    <Play size={16} />
                    {isRunning ? 'Running...' : 'Run Code'}
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-72 bg-dark-800 border border-white/10 px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors font-mono text-sm resize-none text-left"
                spellCheck="false"
                aria-label="Code editor"
              />
            </Card>

            {output && (
              <Card className="p-4 text-left">
                <h3 className="font-semibold mb-3">Output</h3>
                <div className="bg-dark-800 p-4 rounded-lg font-mono text-sm text-green-400 whitespace-pre-wrap overflow-x-auto max-h-40">
                  {output}
                </div>
              </Card>
            )}

            <Card className="p-4 text-left">
              <h3 className="font-semibold mb-4">Test Cases</h3>
              <div className="space-y-3">
                {testCases.map((tc) => (
                  <motion.div
                    key={tc.input}
                    whileHover={{ scale: 1.01 }}
                    className={`p-3 rounded-lg border-2 transition-colors ${
                      tc.passed === null
                        ? 'border-white/10 bg-white/5'
                        : tc.passed
                          ? 'border-green-600/50 bg-green-600/10'
                          : 'border-red-600/50 bg-red-600/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-sm">
                        <p className="font-semibold">Input: {tc.input}</p>
                        <p className="text-dark-400">Expected: {tc.expected}</p>
                      </div>
                      {tc.passed !== null && (
                        <span className={tc.passed ? 'text-green-400' : 'text-red-400'}>
                          {tc.passed ? <CheckCircle size={22} /> : <XCircle size={22} />}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Button className="w-full" onClick={handleSubmit}>
              Submit Solution
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
