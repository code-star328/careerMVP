import React, { useState } from 'react';
import { Users, Target, TrendingUp, Plus, Search, Filter, MoreVertical, Award, AlertTriangle } from 'lucide-react';

const teams = [
  {
    id: 1,
    name: 'Data Analytics Team',
    department: 'Business Intelligence',
    lead: 'Sarah Johnson',
    members: 8,
    avgScore: 91,
    topFactors: ['Analytical Thinking', 'Technical Expertise', 'Problem Solving'],
    composition: {
      'Analytical Thinking': 35,
      'Technical Expertise': 25,
      'Problem Solving': 20,
      'Communication': 12,
      'Team Leadership': 8
    },
    performance: 'High',
    recommendations: ['Add creative thinker', 'Strengthen leadership']
  },
  {
    id: 2,
    name: 'Product Innovation Team',
    department: 'Product',
    lead: 'Michael Chen',
    members: 12,
    avgScore: 87,
    topFactors: ['Creative Innovation', 'Strategic Planning', 'User Empathy'],
    composition: {
      'Creative Innovation': 30,
      'Strategic Planning': 25,
      'User Empathy': 20,
      'Technical Expertise': 15,
      'Communication': 10
    },
    performance: 'High',
    recommendations: ['Balance technical skills', 'Add data analyst']
  },
  {
    id: 3,
    name: 'Customer Success Team',
    department: 'Customer Success',
    lead: 'Emily Rodriguez',
    members: 15,
    avgScore: 84,
    topFactors: ['Communication', 'Empathy', 'Problem Solving'],
    composition: {
      'Communication': 40,
      'Empathy': 25,
      'Problem Solving': 20,
      'Team Leadership': 10,
      'Analytical Thinking': 5
    },
    performance: 'Medium',
    recommendations: ['Strengthen analytical skills', 'Add technical expertise']
  },
  {
    id: 4,
    name: 'Engineering Platform Team',
    department: 'Engineering',
    lead: 'David Park',
    members: 10,
    avgScore: 93,
    topFactors: ['Technical Expertise', 'System Thinking', 'Innovation'],
    composition: {
      'Technical Expertise': 45,
      'System Thinking': 25,
      'Innovation': 15,
      'Problem Solving': 10,
      'Communication': 5
    },
    performance: 'High',
    recommendations: ['Improve communication', 'Add UX perspective']
  }
];

const geniusFactorColors = {
  'Analytical Thinking': 'blue',
  'Creative Innovation': 'purple',
  'Technical Expertise': 'indigo',
  'Communication': 'green',
  'Team Leadership': 'orange',
  'Problem Solving': 'red',
  'Strategic Planning': 'pink',
  'System Thinking': 'teal',
  'User Empathy': 'yellow',
  'Empathy': 'emerald',
  'Innovation': 'violet'
};

const TeamComposition: React.FC = () => {
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  const departments = [
    { id: 'all', label: 'All Departments' },
    { id: 'Business Intelligence', label: 'Business Intelligence' },
    { id: 'Product', label: 'Product' },
    { id: 'Customer Success', label: 'Customer Success' },
    { id: 'Engineering', label: 'Engineering' },
  ];

  const filteredTeams = teams.filter(team => {
    const matchesSearch = team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         team.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || team.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case 'High': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Low': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getFactorColor = (factor: string) => {
    return geniusFactorColors[factor] || 'gray';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Team Composition Analysis</h1>
          <p className="text-gray-600">Optimize team performance through strategic genius factor distribution</p>
        </div>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
          <Plus className="h-4 w-4" />
          <span>New Team</span>
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Total Teams</h3>
              <p className="text-2xl font-bold text-blue-600">{teams.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 p-3 rounded-xl">
              <Target className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Avg Team Score</h3>
              <p className="text-2xl font-bold text-green-600">
                {Math.round(teams.reduce((sum, team) => sum + team.avgScore, 0) / teams.length)}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-purple-100 p-3 rounded-xl">
              <Award className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">High Performers</h3>
              <p className="text-2xl font-bold text-purple-600">
                {teams.filter(team => team.performance === 'High').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-orange-100 p-3 rounded-xl">
              <AlertTriangle className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Need Attention</h3>
              <p className="text-2xl font-bold text-orange-600">
                {teams.filter(team => team.performance !== 'High').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search teams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {departments.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Teams Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {filteredTeams.map((team) => (
          <div key={team.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{team.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPerformanceColor(team.performance)}`}>
                    {team.performance}
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{team.department}</span>
                  <span>•</span>
                  <span>Lead: {team.lead}</span>
                  <span>•</span>
                  <span>{team.members} members</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-blue-600">{team.avgScore}%</div>
                  <div className="text-sm text-gray-500">Avg Score</div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <MoreVertical className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Genius Factor Composition */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-3">Genius Factor Distribution</h4>
              <div className="space-y-3">
                {Object.entries(team.composition).map(([factor, percentage]) => (
                  <div key={factor} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 flex-1">
                      <div className={`w-3 h-3 bg-${getFactorColor(factor)}-500 rounded-full`}></div>
                      <span className="text-sm font-medium text-gray-700">{factor}</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 w-32">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-${getFactorColor(factor)}-500 h-2 rounded-full transition-all duration-1000`}
                          style={{width: `${(percentage / 50) * 100}%`}}
                        ></div>
                      </div>
                      <span className="text-sm font-bold text-gray-600 w-8 text-right">{percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="border-t border-gray-200 pt-4">
              <h4 className="font-semibold text-gray-900 mb-3">Optimization Recommendations</h4>
              <div className="space-y-2">
                {team.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between items-center mt-4">
                <button
                  onClick={() => setSelectedTeam(selectedTeam === team.id ? null : team.id)}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  {selectedTeam === team.id ? 'Hide Details' : 'View Details'}
                </button>
                
                <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm transition-colors">
                  Optimize Team
                </button>
              </div>
            </div>

            {/* Detailed Analysis */}
            {selectedTeam === team.id && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-3">Top Strengths</h5>
                    <div className="space-y-2">
                      {team.topFactors.map((factor, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className={`w-3 h-3 bg-${getFactorColor(factor)}-500 rounded-full`}></div>
                          <span className="text-sm text-gray-700">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-gray-900 mb-3">Improvement Areas</h5>
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">• Cross-functional collaboration</div>
                      <div className="text-sm text-gray-600">• Knowledge sharing processes</div>
                      <div className="text-sm text-gray-600">• External stakeholder management</div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                  <h5 className="font-semibold text-blue-900 mb-2">AI Recommendation</h5>
                  <p className="text-sm text-blue-700">
                    Consider adding a team member with strong Creative Innovation skills to balance the analytical focus 
                    and enhance problem-solving diversity. This could improve team performance by an estimated 8-12%.
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {filteredTeams.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="bg-gray-100 p-4 rounded-full w-fit mx-auto mb-4">
            <Users className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No teams found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or create a new team.</p>
        </div>
      )}
    </div>
  );
};

export default TeamComposition;