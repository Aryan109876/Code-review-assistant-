import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Eye,
  Star,
  Trash2
} from 'lucide-react';

export function ReviewHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterSeverity, setFilterSeverity] = useState('all');

  const reviews = [
    {
      id: 1,
      filename: 'user-authentication.py',
      project: 'Auth Service',
      date: '2024-01-15',
      status: 'completed',
      overallScore: 85,
      issuesFound: 5,
      severity: 'medium',
      author: 'Sarah Chen',
      language: 'Python',
      starred: true
    },
    {
      id: 2,
      filename: 'api-endpoints.js',
      project: 'Backend API',
      date: '2024-01-14',
      status: 'completed',
      overallScore: 72,
      issuesFound: 8,
      severity: 'high',
      author: 'Mike Johnson',
      language: 'JavaScript',
      starred: false
    },
    {
      id: 3,
      filename: 'data-processing.py',
      project: 'ML Pipeline',
      date: '2024-01-13',
      status: 'failed',
      overallScore: 45,
      issuesFound: 12,
      severity: 'critical',
      author: 'Alex Rodriguez',
      language: 'Python',
      starred: false
    },
    {
      id: 4,
      filename: 'langchain-prompts.js',
      project: 'AI Assistant',
      date: '2024-01-12',
      status: 'completed',
      overallScore: 91,
      issuesFound: 2,
      severity: 'low',
      author: 'Emily Davis',
      language: 'JavaScript',
      starred: true
    },
    {
      id: 5,
      filename: 'database-queries.sql',
      project: 'Data Layer',
      date: '2024-01-11',
      status: 'completed',
      overallScore: 78,
      issuesFound: 6,
      severity: 'medium',
      author: 'David Wilson',
      language: 'SQL',
      starred: false
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'failed': return 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400';
      case 'in-progress': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/30 dark:text-gray-400';
    }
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

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || review.status === filterStatus;
    const matchesSeverity = filterSeverity === 'all' || review.severity === filterSeverity;
    
    return matchesSearch && matchesStatus && matchesSeverity;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Review History</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            View and manage your past code reviews
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export All</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by filename, project, or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
              <option value="in-progress">In Progress</option>
            </select>
          </div>
          
          <div>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600 dark:text-gray-400">
          Showing {filteredReviews.length} of {reviews.length} reviews
        </p>
      </div>

      {/* Reviews Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">File</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Project</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Author</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Date</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Score</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Issues</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 dark:text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredReviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{review.filename}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{review.language}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-900 dark:text-white">{review.project}</td>
                  <td className="py-4 px-6 text-gray-900 dark:text-white">{review.author}</td>
                  <td className="py-4 px-6 text-gray-600 dark:text-gray-400">{review.date}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(review.status)}`}>
                      {review.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {review.status === 'failed' && <AlertTriangle className="w-3 h-3 mr-1" />}
                      {review.status === 'in-progress' && <Clock className="w-3 h-3 mr-1" />}
                      {review.status}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`font-semibold ${getScoreColor(review.overallScore)}`}>
                      {review.overallScore}/100
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900 dark:text-white">{review.issuesFound}</span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(review.severity)}`}>
                        {review.severity}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </button>
                      <button
                        className={`p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                          review.starred ? 'text-amber-500' : 'text-gray-600 dark:text-gray-400'
                        }`}
                        title="Toggle Star"
                      >
                        <Star className={`w-4 h-4 ${review.starred ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        title="Download Report"
                      >
                        <Download className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </button>
                      <button
                        className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredReviews.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No reviews found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try adjusting your filters or submit a new code review.</p>
          </div>
        )}
      </div>
    </div>
  );
}