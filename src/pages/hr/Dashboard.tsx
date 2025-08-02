import React from 'react';
import { Users, TrendingUp, AlertTriangle, Target, Award, Clock, ChevronRight, BarChart3 } from 'lucide-react';

const Dashboard: React.FC = () => {
  const geniusFactorDistribution = [
    { factor: 'Analytical Thinking', percentage: 23, color: 'blue' },
    { factor: 'Creative Innovation', percentage: 18, color: 'purple' },
    { factor: 'Team Leadership', percentage: 15, color: 'green' },
    { factor: 'Technical Expertise', percentage: 14, color: 'indigo' },
    { factor: 'Strategic Planning', percentage: 12, color: 'orange' },
    { factor: 'Communication', percentage: 10, color: 'pink' },
    { factor: 'Problem Solving', percentage: 8, color: 'red' }
  ];

  const recentAssessments = [
    { name: 'Sarah Johnson', department: 'Engineering', date: '2 hours ago', score: 92 },
    { name: 'Michael Chen', department: 'Marketing', date: '5 hours ago', score: 87 },
    { name: 'Emily Rodriguez', department: 'Sales', date: '1 day ago', score: 94 },
    { name: 'David Park', department: 'Product', date: '1 day ago', score: 89 },
    { name: 'Lisa Thompson', department: 'Operations', date: '2 days ago', score: 91 }
  ];

  const retentionAlerts = [
    { name: 'Alex Kim', department: 'Engineering', risk: 'High', reason: 'Skills underutilized' },
    { name: 'Maria Santos', department: 'Design', risk: 'Medium', reason: 'Career stagnation' },
    { name: 'James Wilson', department: 'Sales', risk: 'High', reason: 'Role mismatch' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">HR Dashboard</h1>
        <p className="text-gray-600">Comprehensive workforce insights powered by Genius Factor analytics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Total Employees</h3>
              <p className="text-2xl font-bold text-blue-600">1,247</p>
            </div>
          </div>
          <div className="flex items-center text-sm text-green-600">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>+3.2% from last month</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 p-3 rounded-xl">
              <Target className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Assessments Completed</h3>
              <p className="text-2xl font-bold text-green-600">892</p>
            </div>
          </div>
          <div className="flex items-center text-sm text-green-600">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>71.5% completion rate</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-orange-100 p-3 rounded-xl">
              <AlertTriangle className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Retention Alerts</h3>
              <p className="text-2xl font-bold text-orange-600">23</p>
            </div>
          </div>
          <div className="flex items-center text-sm text-red-600">
            <AlertTriangle className="h-4 w-4 mr-1" />
            <span>3 high-risk employees</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 p-3 rounded-xl">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Internal Placements</h3>
              <p className="text-2xl font-bold text-purple-600">47</p>
            </div>
          </div>
          <div className="flex items-center text-sm text-green-600">
            <TrendingUp className="h-4 w-4 mr-1" />
            <span>+12% this quarter</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Genius Factor Distribution */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Workforce Genius Factor Distribution</h2>
              <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700">
                <span>View Details</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            
            <div className="space-y-4">
              {geniusFactorDistribution.map((item, index) => (
                <div key={item.factor} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-1">
                    <div className={`w-4 h-4 bg-${item.color}-500 rounded-full`}></div>
                    <span className="font-medium text-gray-900">{item.factor}</span>
                  </div>
                  
                  <div className="flex items-center space-x-4 w-48">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-${item.color}-500 h-2 rounded-full transition-all duration-1000`}
                        style={{width: `${(item.percentage / 25) * 100}%`}}
                      ></div>
                    </div>
                    <span className="font-bold text-gray-700 w-12 text-right">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <div>
                  <h4 className="font-semibold text-blue-900">Key Insight</h4>
                  <p className="text-sm text-blue-700">
                    Strong analytical talent pool with growth opportunities in creative innovation roles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Assessments</h3>
            
            <div className="space-y-3">
              {recentAssessments.map((assessment, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{assessment.name}</div>
                    <div className="text-sm text-gray-500">{assessment.department}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-green-600">{assessment.score}%</div>
                    <div className="text-xs text-gray-500">{assessment.date}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-4 text-center text-blue-600 hover:text-blue-700 font-medium">
              View All Assessments
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Retention Alerts</h3>
              <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                {retentionAlerts.length} Active
              </span>
            </div>
            
            <div className="space-y-3">
              {retentionAlerts.map((alert, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-medium text-gray-900">{alert.name}</div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      alert.risk === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {alert.risk} Risk
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 mb-1">{alert.department}</div>
                  <div className="text-xs text-gray-600">{alert.reason}</div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-4 text-center text-orange-600 hover:text-orange-700 font-medium">
              View All Alerts
            </button>
          </div>
        </div>
      </div>

      {/* ROI Metrics */}
      <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-6">ROI Impact Metrics</h2>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">18%</div>
            <div className="text-blue-100">Reduction in Turnover</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">$2.4M</div>
            <div className="text-blue-100">Annual Savings</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">85%</div>
            <div className="text-blue-100">Employee Satisfaction</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">3.2x</div>
            <div className="text-blue-100">Internal Mobility Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;