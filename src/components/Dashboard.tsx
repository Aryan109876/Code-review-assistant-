import React, { useState } from 'react';
import { 
  Code2, 
  TrendingUp, 
  Shield, 
  Zap, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  FileText,
  Users,
  Activity
} from 'lucide-react';

export function Dashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  const stats = [
    {
      title: 'Total Reviews',
      value: '1,247',
      change: '+12.3%',
      icon: FileText,
      color: 'blue',
      trend: 'up'
    },
    {
      title: 'Issues Found',
      value: '3,891',
      change: '-8.1%',
      icon: AlertTriangle,
      color: 'amber',
      trend: 'down'
    },
    {
      title: 'Security Fixes',
      value: '127',
      change: '+23.4%',
      icon: Shield,
      color: 'emerald',
      trend: 'up'
    },
    {
      title: 'Performance Gains',
      value: '43%',
      change: '+5.2%',
      icon: Zap,
      color: 'purple',
      trend: 'up'
    }
  ];

  const recentReviews = [
    {
      id: 1,
      file: 'user-authentication.py',
      status: 'completed',
      issues: 5,
      severity: 'high',
      time: '2 hours ago',
      author: 'Sarah Chen'
    },
    {
      id: 2,
      file: 'api-endpoints.js',
      status: 'completed',
      issues: 2,
      severity: 'medium',
      time: '4 hours ago',
      author: 'Mike Johnson'
    },
    {
      id: 3,
      file: 'data-processing.py',
      status: 'analyzing',
      issues: 0,
      severity: 'low',
      time: '6 hours ago',
      author: 'Alex Rodriguez'
    },
    {
      id: 4,
      file: 'langchain-prompts.js',
      status: 'completed',
      issues: 8,
      severity: 'high',
      time: '1 day ago',
      author: 'Emily Davis'
    },
  ];

  const issueCategories = [
    { name: 'Performance', count: 45, color: 'bg-blue-500' },
    { name: 'Security', count: 32, color: 'bg-red-500' },
    { name: 'AI Optimization', count: 28, color: 'bg-purple-500' },
    { name: 'Code Quality', count: 19, color: 'bg-emerald-500' },
    { name: 'Best Practices', count: 12, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            AI-powered code review insights and analytics
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
              </div>
              <span className={`text-sm font-medium ${
                stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Reviews */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Reviews</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <div key={review.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                      <Code2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{review.file}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">by {review.author}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          review.status === 'completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' :
                          review.status === 'analyzing' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'
                        }`}>
                          {review.status === 'analyzing' && <Activity className="w-3 h-3 mr-1 animate-spin" />}
                          {review.status}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          review.severity === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' :
                          review.severity === 'medium' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400' :
                          'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                        }`}>
                          {review.issues} issues
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{review.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Issue Categories */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Issue Categories</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {issueCategories.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{category.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{category.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">Ready to analyze your code?</h3>
            <p className="text-blue-100">Submit your code for AI-powered review and optimization suggestions.</p>
          </div>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
            Submit Code
          </button>
        </div>
      </div>
    </div>
  );
}