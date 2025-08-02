import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Target, Filter, Calendar, Download, RefreshCw } from 'lucide-react';

const Analytics: React.FC = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('6m');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const timeRanges = [
    { id: '3m', label: '3 Months' },
    { id: '6m', label: '6 Months' },
    { id: '1y', label: '1 Year' },
  ];

  const departments = [
    { id: 'all', label: 'All Departments' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'marketing', label: 'Marketing' },
    { id: 'sales', label: 'Sales' },
    { id: 'product', label: 'Product' },
    { id: 'operations', label: 'Operations' },
  ];

  const performanceMetrics = [
    { metric: 'Assessment Completion Rate', current: 87, previous: 82, trend: 'up' },
    { metric: 'Employee Engagement Score', current: 8.4, previous: 7.9, trend: 'up' },
    { metric: 'Internal Mobility Rate', current: 24, previous: 18, trend: 'up' },
    { metric: 'Retention Rate', current: 94, previous: 89, trend: 'up' },
    { metric: 'Skills Match Accuracy', current: 91, previous: 88, trend: 'up' },
    { metric: 'Time to Fill Positions', current: 18, previous: 25, trend: 'down' },
  ];

  const geniusFactorTrends = [
    { factor: 'Analytical Thinking', q1: 20, q2: 22, q3: 23, q4: 24 },
    { factor: 'Creative Innovation', q1: 15, q2: 16, q3: 17, q4: 18 },
    { factor: 'Team Leadership', q1: 12, q2: 14, q3: 15, q4: 16 },
    { factor: 'Technical Expertise', q1: 18, q2: 17, q3: 16, q4: 15 },
    { factor: 'Strategic Planning', q1: 10, q2: 11, q3: 12, q4: 13 },
  ];

  const departmentBreakdown = [
    { department: 'Engineering', employees: 245, avgScore: 89, topFactor: 'Technical Expertise' },
    { department: 'Marketing', employees: 178, avgScore: 85, topFactor: 'Creative Innovation' },
    { department: 'Sales', employees: 192, avgScore: 87, topFactor: 'Communication' },
    { department: 'Product', employees: 134, avgScore: 91, topFactor: 'Strategic Planning' },
    { department: 'Operations', employees: 156, avgScore: 84, topFactor: 'Analytical Thinking' },
    { department: 'HR', employees: 89, avgScore: 88, topFactor: 'Team Leadership' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Workforce Analytics</h1>
          <p className="text-gray-600">Advanced insights and trends across your organization</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-gray-400" />
            <select
              value={selectedTimeRange}
              onChange={(e) => setSelectedTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {timeRanges.map(range => (
                <option key={range.id} value={range.id}>{range.label}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.label}</option>
              ))}
            </select>
          </div>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Key Performance Indicators</h2>
          <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-700">
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </button>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {performanceMetrics.map((metric, index) => (
            <div key={index} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{metric.metric}</h3>
                <div className={`flex items-center space-x-1 text-sm ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-blue-600'
                }`}>
                  <TrendingUp className={`h-4 w-4 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                  <span>
                    {metric.trend === 'up' ? '+' : '-'}
                    {Math.abs(metric.current - metric.previous)}
                    {metric.metric.includes('Rate') || metric.metric.includes('Score') ? '%' : ''}
                  </span>
                </div>
              </div>
              
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {metric.current}
                {metric.metric.includes('Rate') ? '%' : metric.metric.includes('Score') ? '/10' : metric.metric.includes('Time') ? ' days' : ''}
              </div>
              
              <div className="text-sm text-gray-500">
                Previous: {metric.previous}
                {metric.metric.includes('Rate') ? '%' : metric.metric.includes('Score') ? '/10' : metric.metric.includes('Time') ? ' days' : ''}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* Genius Factor Trends */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Genius Factor Trends</h2>
          
          <div className="space-y-6">
            {geniusFactorTrends.map((trend, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{trend.factor}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Q1: {trend.q1}%</span>
                    <span>Q2: {trend.q2}%</span>
                    <span>Q3: {trend.q3}%</span>
                    <span className="font-bold">Q4: {trend.q4}%</span>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                      style={{width: `${(trend.q4 / 30) * 100}%`}}
                    ></div>
                  </div>
                  <div className="absolute -top-1 right-0 w-4 h-4 bg-purple-500 rounded-full shadow-lg"></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
            <div className="flex items-center space-x-3">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <div>
                <h4 className="font-semibold text-blue-900">Trending Up</h4>
                <p className="text-sm text-blue-700">
                  Creative Innovation showing strongest growth trajectory (+20% YoY)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Department Performance */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Department Performance</h2>
          
          <div className="space-y-4">
            {departmentBreakdown.map((dept, index) => (
              <div key={index} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{dept.department}</h3>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{dept.employees}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Avg Score: </span>
                    <span className="font-bold text-blue-600">{dept.avgScore}%</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Top Factor: </span>
                    <span className="font-bold text-green-600">{dept.topFactor}</span>
                  </div>
                </div>
                
                <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                    style={{width: `${dept.avgScore}%`}}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
            <div className="flex items-center space-x-3">
              <Target className="h-5 w-5 text-green-600" />
              <div>
                <h4 className="font-semibold text-green-900">Top Performer</h4>
                <p className="text-sm text-green-700">
                  Product team leads with 91% average Genius Factor score
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Predictive Insights */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-6">AI-Powered Predictive Insights</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
            <h3 className="font-bold text-lg mb-2">Retention Forecast</h3>
            <p className="text-purple-100 mb-4">
              Based on current trends, expect 3% improvement in retention over next quarter.
            </p>
            <div className="text-2xl font-bold">97.2%</div>
            <div className="text-sm text-purple-200">Predicted retention rate</div>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
            <h3 className="font-bold text-lg mb-2">Skill Gap Analysis</h3>
            <p className="text-purple-100 mb-4">
              Growing demand for creative innovation skills across all departments.
            </p>
            <div className="text-2xl font-bold">+15%</div>
            <div className="text-sm text-purple-200">Projected skill gap</div>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6">
            <h3 className="font-bold text-lg mb-2">Internal Mobility</h3>
            <p className="text-purple-100 mb-4">
              Optimal conditions for 42 internal promotions in next 6 months.
            </p>
            <div className="text-2xl font-bold">42</div>
            <div className="text-sm text-purple-200">Recommended promotions</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;