import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  Filter,
  Users,
  Code2,
  Shield,
  Zap,
  AlertTriangle
} from 'lucide-react';

export function Analytics() {
  const [timeRange, setTimeRange] = useState('30d');
  const [chartType, setChartType] = useState('line');

  const metrics = [
    {
      title: 'Code Quality Trend',
      value: '78.5%',
      change: '+5.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'emerald'
    },
    {
      title: 'Security Score',
      value: '85.2%',
      change: '+12.3%',
      trend: 'up',
      icon: Shield,
      color: 'blue'
    },
    {
      title: 'Performance Index',
      value: '72.8%',
      change: '-2.1%',
      trend: 'down',
      icon: Zap,
      color: 'purple'
    },
    {
      title: 'Critical Issues',
      value: '23',
      change: '-15.4%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'red'
    }
  ];

  const issueBreakdown = [
    { category: 'Performance', count: 145, percentage: 35, color: 'bg-blue-500' },
    { category: 'Security', count: 98, percentage: 24, color: 'bg-red-500' },
    { category: 'AI Optimization', count: 87, percentage: 21, color: 'bg-purple-500' },
    { category: 'Code Quality', count: 56, percentage: 14, color: 'bg-emerald-500' },
    { category: 'Best Practices', count: 27, percentage: 6, color: 'bg-amber-500' }
  ];

  const languageStats = [
    { language: 'Python', reviews: 324, avgScore: 78.5, color: 'bg-blue-600' },
    { language: 'JavaScript', reviews: 256, avgScore: 82.1, color: 'bg-yellow-500' },
    { language: 'TypeScript', reviews: 189, avgScore: 85.3, color: 'bg-blue-700' },
    { language: 'Java', reviews: 145, avgScore: 75.2, color: 'bg-orange-600' },
    { language: 'Go', reviews: 89, avgScore: 88.7, color: 'bg-cyan-600' },
    { language: 'Rust', reviews: 67, avgScore: 91.2, color: 'bg-orange-800' }
  ];

  const teamPerformance = [
    { name: 'Sarah Chen', reviews: 45, avgScore: 89.2, improvement: '+8.3%' },
    { name: 'Mike Johnson', reviews: 38, avgScore: 76.5, improvement: '+12.1%' },
    { name: 'Alex Rodriguez', reviews: 52, avgScore: 82.8, improvement: '-2.4%' },
    { name: 'Emily Davis', reviews: 41, avgScore: 85.6, improvement: '+15.7%' },
    { name: 'David Wilson', reviews: 29, avgScore: 79.3, improvement: '+6.8%' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Deep insights into your code quality and team performance
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-${metric.color}-100 dark:bg-${metric.color}-900/30`}>
                <metric.icon className={`w-6 h-6 text-${metric.color}-600 dark:text-${metric.color}-400`} />
              </div>
              <span className={`text-sm font-medium flex items-center ${
                metric.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {metric.trend === 'up' ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                {metric.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{metric.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Issue Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Issue Breakdown</h3>
            <PieChart className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {issueBreakdown.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                  <span className="font-medium text-gray-900 dark:text-white">{item.category}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">{item.count}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{item.percentage}%</div>
                  </div>
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${item.color}`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Language Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Language Performance</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {languageStats.map((lang, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${lang.color}`}></div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{lang.language}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{lang.reviews} reviews</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">{lang.avgScore}%</div>
                  <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${lang.color}`}
                      style={{ width: `${lang.avgScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Performance */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Team Performance</h3>
          <Users className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left pb-4 font-semibold text-gray-900 dark:text-white">Developer</th>
                <th className="text-left pb-4 font-semibold text-gray-900 dark:text-white">Reviews</th>
                <th className="text-left pb-4 font-semibold text-gray-900 dark:text-white">Avg Score</th>
                <th className="text-left pb-4 font-semibold text-gray-900 dark:text-white">Improvement</th>
                <th className="text-left pb-4 font-semibold text-gray-900 dark:text-white">Performance</th>
              </tr>
            </thead>
            <tbody className="space-y-4">
              {teamPerformance.map((member, index) => (
                <tr key={index} className="border-b border-gray-100 dark:border-gray-700 last:border-b-0">
                  <td className="py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{member.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-gray-900 dark:text-white">{member.reviews}</td>
                  <td className="py-4">
                    <span className="font-semibold text-gray-900 dark:text-white">{member.avgScore}%</span>
                  </td>
                  <td className="py-4">
                    <span className={`font-medium ${
                      member.improvement.startsWith('+') ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      {member.improvement}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            member.avgScore >= 85 ? 'bg-emerald-500' :
                            member.avgScore >= 75 ? 'bg-blue-500' :
                            member.avgScore >= 65 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${member.avgScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {member.avgScore >= 85 ? 'Excellent' :
                         member.avgScore >= 75 ? 'Good' :
                         member.avgScore >= 65 ? 'Average' : 'Needs Improvement'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights Panel */}
      <div className="bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-900/20 dark:to-emerald-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-4">📊 Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div className="bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-800 dark:text-blue-300 mb-2">🎯 Top Priority</h4>
            <p className="text-blue-700 dark:text-blue-400">Focus on security improvements - 32 critical vulnerabilities need attention.</p>
          </div>
          <div className="bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg">
            <h4 className="font-medium text-emerald-800 dark:text-emerald-300 mb-2">🚀 Best Performer</h4>
            <p className="text-emerald-700 dark:text-emerald-400">Rust shows highest code quality scores at 91.2% average.</p>
          </div>
          <div className="bg-white/50 dark:bg-gray-800/50 p-4 rounded-lg">
            <h4 className="font-medium text-amber-800 dark:text-amber-300 mb-2">📈 Growth Trend</h4>
            <p className="text-amber-700 dark:text-amber-400">Overall team improvement of +8.7% this month.</p>
          </div>
        </div>
      </div>
    </div>
  );
}