import React, { useState } from 'react';
import { AlertTriangle, TrendingDown, Users, Clock, Target, Filter, Search, Mail, MessageSquare, Calendar } from 'lucide-react';

const riskEmployees = [
  {
    id: 1,
    name: 'Alex Kim',
    department: 'Engineering',
    role: 'Senior Software Engineer',
    riskLevel: 'High',
    riskScore: 85,
    riskFactors: ['Skills underutilized', 'Limited growth opportunities', 'Team dynamics'],
    geniusFactor: 'Technical Expertise',
    tenure: '3.2 years',
    lastAssessment: '2 weeks ago',
    manager: 'Sarah Johnson',
    predictedExitDate: '2-4 months',
    interventions: ['Career discussion', 'Role adjustment', 'Skill development'],
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
  },
  {
    id: 2,
    name: 'Maria Santos',
    department: 'Design',
    role: 'UX Designer',
    riskLevel: 'High',
    riskScore: 78,
    riskFactors: ['Career stagnation', 'Workload imbalance', 'Recognition gap'],
    geniusFactor: 'Creative Innovation',
    tenure: '2.8 years',
    lastAssessment: '1 week ago',
    manager: 'Michael Chen',
    predictedExitDate: '3-5 months',
    interventions: ['Promotion pathway', 'Creative projects', 'Public recognition'],
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
  },
  {
    id: 3,
    name: 'James Wilson',
    department: 'Sales',
    role: 'Account Manager',
    riskLevel: 'High',
    riskScore: 82,
    riskFactors: ['Role mismatch', 'Compensation concerns', 'Work-life balance'],
    geniusFactor: 'Strategic Planning',
    tenure: '1.5 years',
    lastAssessment: '3 days ago',
    manager: 'Emily Rodriguez',
    predictedExitDate: '1-3 months',
    interventions: ['Role transition', 'Compensation review', 'Flexible schedule'],
    avatar: 'https://images.pexels.com/photos/2182973/pexels-photo-2182973.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
  },
  {
    id: 4,
    name: 'Lisa Chen',
    department: 'Marketing',
    role: 'Content Manager',
    riskLevel: 'Medium',
    riskScore: 65,
    riskFactors: ['Limited autonomy', 'Skill development needs'],
    geniusFactor: 'Communication',
    tenure: '2.1 years',
    lastAssessment: '1 week ago',
    manager: 'David Park',
    predictedExitDate: '6-8 months',
    interventions: ['Autonomy increase', 'Training programs'],
    avatar: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
  },
  {
    id: 5,
    name: 'Robert Johnson',
    department: 'Product',
    role: 'Product Manager',
    riskLevel: 'Medium',
    riskScore: 58,
    riskFactors: ['Cross-team friction', 'Process inefficiencies'],
    geniusFactor: 'Analytical Thinking',
    tenure: '4.3 years',
    lastAssessment: '4 days ago',
    manager: 'Lisa Thompson',
    predictedExitDate: '8-12 months',
    interventions: ['Team collaboration', 'Process optimization'],
    avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
  }
];

const RetentionRisk: React.FC = () => {
  const [selectedEmployee, setSelectedEmployee] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const riskLevels = [
    { id: 'all', label: 'All Risk Levels' },
    { id: 'High', label: 'High Risk' },
    { id: 'Medium', label: 'Medium Risk' },
    { id: 'Low', label: 'Low Risk' },
  ];

  const departments = [
    { id: 'all', label: 'All Departments' },
    { id: 'Engineering', label: 'Engineering' },
    { id: 'Design', label: 'Design' },
    { id: 'Sales', label: 'Sales' },
    { id: 'Marketing', label: 'Marketing' },
    { id: 'Product', label: 'Product' },
  ];

  const filteredEmployees = riskEmployees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = riskFilter === 'all' || emp.riskLevel === riskFilter;
    const matchesDepartment = departmentFilter === 'all' || emp.department === departmentFilter;
    return matchesSearch && matchesRisk && matchesDepartment;
  });

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-600 bg-red-100 border-red-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'Low': return 'text-green-600 bg-green-100 border-green-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getRiskScoreColor = (score: number) => {
    if (score >= 80) return 'text-red-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-green-600';
  };

  const highRiskCount = riskEmployees.filter(emp => emp.riskLevel === 'High').length;
  const mediumRiskCount = riskEmployees.filter(emp => emp.riskLevel === 'Medium').length;
  const avgRiskScore = Math.round(riskEmployees.reduce((sum, emp) => sum + emp.riskScore, 0) / riskEmployees.length);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Retention Risk Analysis</h1>
        <p className="text-gray-600">Proactive identification and intervention for at-risk employees</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-red-100 p-3 rounded-xl">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">High Risk</h3>
              <p className="text-2xl font-bold text-red-600">{highRiskCount}</p>
            </div>
          </div>
          <div className="text-sm text-red-600">Immediate attention required</div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-yellow-100 p-3 rounded-xl">
              <TrendingDown className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Medium Risk</h3>
              <p className="text-2xl font-bold text-yellow-600">{mediumRiskCount}</p>
            </div>
          </div>
          <div className="text-sm text-yellow-600">Monitor closely</div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Total At Risk</h3>
              <p className="text-2xl font-bold text-blue-600">{riskEmployees.length}</p>
            </div>
          </div>
          <div className="text-sm text-blue-600">
            {Math.round((riskEmployees.length / 1247) * 100)}% of workforce
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 p-3 rounded-xl">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Avg Risk Score</h3>
              <p className={`text-2xl font-bold ${getRiskScoreColor(avgRiskScore)}`}>{avgRiskScore}</p>
            </div>
          </div>
          <div className="text-sm text-purple-600">AI-calculated risk</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {riskLevels.map(level => (
                <option key={level.id} value={level.id}>{level.label}</option>
              ))}
            </select>
            
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Risk Employees List */}
      <div className="space-y-6">
        {filteredEmployees.map((employee) => (
          <div key={employee.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-4 flex-1">
                <img
                  src={employee.avatar}
                  alt={employee.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{employee.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getRiskColor(employee.riskLevel)}`}>
                      {employee.riskLevel} Risk
                    </span>
                  </div>
                  
                  <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                    <div>
                      <span className="font-medium">{employee.role}</span>
                      <div>{employee.department}</div>
                    </div>
                    <div>
                      <span className="font-medium">Manager:</span>
                      <div>{employee.manager}</div>
                    </div>
                    <div>
                      <span className="font-medium">Tenure:</span>
                      <div>{employee.tenure}</div>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Top Genius Factor:</span>
                      <div className="text-blue-600">{employee.geniusFactor}</div>
                    </div>
                    <div>
                      <span className="font-medium">Predicted Exit:</span>
                      <div className="text-red-600">{employee.predictedExitDate}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`text-3xl font-bold ${getRiskScoreColor(employee.riskScore)}`}>
                  {employee.riskScore}
                </div>
                <div className="text-sm text-gray-500">Risk Score</div>
              </div>
            </div>

            {/* Risk Factors */}
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Risk Factors</h4>
              <div className="flex flex-wrap gap-2">
                {employee.riskFactors.map((factor, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    {factor}
                  </span>
                ))}
              </div>
            </div>

            {/* Interventions */}
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Recommended Interventions</h4>
              <div className="grid md:grid-cols-3 gap-2">
                {employee.interventions.map((intervention, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-green-700 bg-green-50 p-2 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>{intervention}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={() => setSelectedEmployee(selectedEmployee === employee.id ? null : employee.id)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {selectedEmployee === employee.id ? 'Hide Details' : 'View Details'}
              </button>
              
              <div className="flex space-x-3">
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors">
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors">
                  <MessageSquare className="h-4 w-4" />
                  <span>1-on-1</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors">
                  <Calendar className="h-4 w-4" />
                  <span>Schedule</span>
                </button>
              </div>
            </div>

            {/* Detailed Analysis */}
            {selectedEmployee === employee.id && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-3">Detailed Assessment</h5>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Last Assessment:</span>
                        <span className="text-sm font-medium">{employee.lastAssessment}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Career Satisfaction:</span>
                        <span className="text-sm font-medium text-red-600">Low</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Work-Life Balance:</span>
                        <span className="text-sm font-medium text-yellow-600">Fair</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Manager Relationship:</span>
                        <span className="text-sm font-medium text-green-600">Good</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-3">Action Timeline</h5>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="text-sm">
                          <div className="font-medium">Immediate (1-2 weeks)</div>
                          <div className="text-gray-600">Schedule career discussion</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="text-sm">
                          <div className="font-medium">Short-term (1 month)</div>
                          <div className="text-gray-600">Implement role adjustments</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <div className="text-sm">
                          <div className="font-medium">Long-term (3 months)</div>
                          <div className="text-gray-600">Skills development program</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-red-50 rounded-xl">
                  <h5 className="font-semibold text-red-900 mb-2">AI Prediction</h5>
                  <p className="text-sm text-red-700">
                    Without intervention, there's an {employee.riskScore}% probability this employee will leave within 
                    {employee.predictedExitDate.toLowerCase()}. Implementing recommended interventions could reduce 
                    this risk by 40-60%.
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {filteredEmployees.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="bg-gray-100 p-4 rounded-full w-fit mx-auto mb-4">
            <Users className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No at-risk employees found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
        </div>
      )}
    </div>
  );
};

export default RetentionRisk;