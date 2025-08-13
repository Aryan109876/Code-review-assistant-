import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  Github, 
  Gitlab, 
  Code2,
  Settings,
  Play,
  AlertCircle,
  CheckCircle,
  Loader,
  X,
  Plus
} from 'lucide-react';

export function CodeSubmission() {
  const [submissionType, setSubmissionType] = useState<'manual' | 'file' | 'repo'>('manual');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('python');
  const [analysisTypes, setAnalysisTypes] = useState({
    performance: true,
    security: true,
    aiOptimization: true,
    codeQuality: true,
    bestPractices: true
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const languages = [
    { value: 'python', label: 'Python' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
    { value: 'csharp', label: 'C#' },
    { value: 'go', label: 'Go' },
    { value: 'rust', label: 'Rust' },
  ];

  const handleAnalysis = async () => {
    if (!code.trim()) return;
    
    setIsAnalyzing(true);
    // Simulate API call
    setTimeout(() => {
      setAnalysisResult({
        overallScore: 78,
        issues: [
          {
            type: 'performance',
            severity: 'high',
            title: 'Inefficient Loop Implementation',
            description: 'The nested loop on line 15-18 has O(n²) complexity. Consider using a hash map for O(n) lookup.',
            line: 15,
            suggestion: 'Replace nested loop with dictionary lookup for better performance.'
          },
          {
            type: 'security',
            severity: 'critical',
            title: 'SQL Injection Vulnerability',
            description: 'Direct string concatenation in SQL query on line 23 is vulnerable to injection attacks.',
            line: 23,
            suggestion: 'Use parameterized queries or ORM methods to prevent SQL injection.'
          },
          {
            type: 'aiOptimization',
            severity: 'medium',
            title: 'Suboptimal Prompt Engineering',
            description: 'The LangChain prompt on line 45 could be more specific for better AI responses.',
            line: 45,
            suggestion: 'Add context and examples to improve prompt effectiveness.'
          }
        ],
        metrics: {
          performance: 72,
          security: 45,
          aiOptimization: 68,
          codeQuality: 85,
          bestPractices: 90
        }
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400';
      case 'high': return 'text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400';
      case 'medium': return 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400';
      case 'low': return 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Submit Code for Review</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Get AI-powered insights on performance, security, and optimization
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Submission Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Submission Type */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Submission Method</h3>
            <div className="flex space-x-4">
              {[
                { id: 'manual', label: 'Manual Input', icon: Code2 },
                { id: 'file', label: 'File Upload', icon: Upload },
                { id: 'repo', label: 'Repository', icon: Github }
              ].map(method => (
                <button
                  key={method.id}
                  onClick={() => setSubmissionType(method.id as any)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-lg border-2 transition-all ${
                    submissionType === method.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <method.icon className="w-5 h-5" />
                  <span className="font-medium">{method.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Code Input */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Code Input</h3>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
              >
                {languages.map(lang => (
                  <option key={lang.value} value={lang.value}>{lang.label}</option>
                ))}
              </select>
            </div>

            {submissionType === 'manual' && (
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your code here for analysis..."
                className="w-full h-64 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            )}

            {submissionType === 'file' && (
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Upload Code Files</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Drag and drop files or click to browse</p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Choose Files
                </button>
              </div>
            )}

            {submissionType === 'repo' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Repository URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/username/repository"
                    className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Branch
                    </label>
                    <input
                      type="text"
                      placeholder="main"
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Path (optional)
                    </label>
                    <input
                      type="text"
                      placeholder="/src"
                      className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Analysis Results */}
          {analysisResult && (
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Analysis Results</h3>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{analysisResult.overallScore}/100</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Overall Score</div>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                {Object.entries(analysisResult.metrics).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle
                          cx="32" cy="32" r="28"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          className="text-gray-200 dark:text-gray-700"
                        />
                        <circle
                          cx="32" cy="32" r="28"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeDasharray={`${(value as number) * 1.76} 176`}
                          className={`${(value as number) >= 80 ? 'text-emerald-500' : 
                            (value as number) >= 60 ? 'text-blue-500' : 
                            (value as number) >= 40 ? 'text-amber-500' : 'text-red-500'}`}
                        />
                      </svg>
                      <div className="text-sm font-bold text-gray-900 dark:text-white -mt-10">
                        {value}%
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Issues */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Issues Found</h4>
                {analysisResult.issues.map((issue: any, index: number) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <h5 className="font-medium text-gray-900 dark:text-white">{issue.title}</h5>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(issue.severity)}`}>
                              {issue.severity}
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">Line {issue.line}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-3">{issue.description}</p>
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-3">
                      <div className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <h6 className="font-medium text-emerald-800 dark:text-emerald-400">Suggested Fix</h6>
                          <p className="text-emerald-700 dark:text-emerald-300 text-sm">{issue.suggestion}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Settings Panel */}
        <div className="space-y-6">
          {/* Analysis Options */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Analysis Options</h3>
            <div className="space-y-3">
              {Object.entries(analysisTypes).map(([key, value]) => (
                <label key={key} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setAnalysisTypes(prev => ({ ...prev, [key]: e.target.checked }))}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-900 dark:text-white capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Analysis Button */}
          <button
            onClick={handleAnalysis}
            disabled={!code.trim() || isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-4 px-6 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
          >
            {isAnalyzing ? (
              <div className="flex items-center justify-center space-x-2">
                <Loader className="w-5 h-5 animate-spin" />
                <span>Analyzing Code...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Start Analysis</span>
              </div>
            )}
          </button>

          {/* Quick Tips */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
            <h4 className="font-semibold text-blue-800 dark:text-blue-400 mb-2">💡 Tips for Better Analysis</h4>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>• Include comments in your code for context</li>
              <li>• Submit complete functions/classes</li>
              <li>• Specify the framework you're using</li>
              <li>• Include error handling code</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}