import React, { useState } from 'react';
import { TrendingUp, BookOpen, Users, Target, ChevronRight, Star, Clock, Award } from 'lucide-react';

const recommendations = [
  {
    id: 1,
    category: 'Career Path',
    title: 'Senior Business Intelligence Analyst',
    description: 'Your analytical thinking and technical expertise make you an ideal candidate for BI roles.',
    match: 94,
    timeToAchieve: '6-12 months',
    requirements: ['Advanced SQL skills', 'Data visualization expertise', 'Business acumen'],
    type: 'career'
  },
  {
    id: 2,
    category: 'Skill Development',
    title: 'Leadership Communication Workshop',
    description: 'Enhance your communication skills to complement your analytical strengths.',
    match: 87,
    timeToAchieve: '2-3 months',
    requirements: ['Workshop attendance', 'Practice sessions', 'Peer feedback'],
    type: 'skill'
  },
  {
    id: 3,
    category: 'Internal Opportunity',
    title: 'Data Strategy Project Lead',
    description: 'Lead the company-wide data strategy initiative launching next quarter.',
    match: 91,
    timeToAchieve: '1-2 months',
    requirements: ['Project management experience', 'Stakeholder alignment', 'Technical oversight'],
    type: 'opportunity'
  },
  {
    id: 4,
    category: 'Mentorship',
    title: 'Strategic Planning Mentor Program',
    description: 'Partner with senior executives to develop strategic thinking capabilities.',
    match: 89,
    timeToAchieve: '6 months',
    requirements: ['Executive sponsor', 'Monthly meetings', 'Action plan development'],
    type: 'mentorship'
  }
];

const Recommendations: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showDetails, setShowDetails] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Recommendations', icon: TrendingUp },
    { id: 'career', label: 'Career Paths', icon: Target },
    { id: 'skill', label: 'Skill Development', icon: BookOpen },
    { id: 'opportunity', label: 'Opportunities', icon: Award },
    { id: 'mentorship', label: 'Mentorship', icon: Users },
  ];

  const filteredRecommendations = selectedCategory === 'all' 
    ? recommendations 
    : recommendations.filter(rec => rec.type === selectedCategory);

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'text-green-600 bg-green-100';
    if (match >= 80) return 'text-blue-600 bg-blue-100';
    return 'text-orange-600 bg-orange-100';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl">
            <TrendingUp className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">AI-Powered Recommendations</h1>
            <p className="text-gray-600">Personalized career and development suggestions based on your Genius Factor profile</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Star className="h-6 w-6 text-green-600" />
              <span className="font-semibold text-gray-900">Match Score</span>
            </div>
            <div className="text-2xl font-bold text-green-600">91% Average</div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Target className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-gray-900">Active Recommendations</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{recommendations.length}</div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Clock className="h-6 w-6 text-purple-600" />
              <span className="font-semibold text-gray-900">Next Review</span>
            </div>
            <div className="text-lg font-bold text-purple-600">30 days</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Category Filter */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Categories</h2>
            
            <div className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                const count = category.id === 'all' 
                  ? recommendations.length 
                  : recommendations.filter(rec => rec.type === category.id).length;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{category.label}</span>
                    </div>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      selectedCategory === category.id ? 'bg-blue-200' : 'bg-gray-200'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recommendations List */}
        <div className="lg:col-span-3">
          <div className="space-y-6">
            {filteredRecommendations.map((recommendation) => (
              <div key={recommendation.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                        {recommendation.category}
                      </span>
                      <div className={`px-3 py-1 rounded-full text-sm font-bold ${getMatchColor(recommendation.match)}`}>
                        {recommendation.match}% Match
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {recommendation.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4">
                      {recommendation.description}
                    </p>
                    
                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{recommendation.timeToAchieve}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setShowDetails(showDetails === recommendation.id ? null : recommendation.id)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                  >
                    <span>Details</span>
                    <ChevronRight className={`h-4 w-4 transition-transform ${
                      showDetails === recommendation.id ? 'rotate-90' : ''
                    }`} />
                  </button>
                </div>
                
                {showDetails === recommendation.id && (
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Requirements & Next Steps:</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">Prerequisites:</h5>
                        <ul className="space-y-1">
                          {recommendation.requirements.map((req, index) => (
                            <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">Action Plan:</h5>
                        <div className="space-y-2">
                          <button className="w-full text-left px-4 py-2 bg-green-50 hover:bg-green-100 text-green-700 rounded-lg transition-colors text-sm">
                            Start Application Process
                          </button>
                          <button className="w-full text-left px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors text-sm">
                            Schedule Information Session
                          </button>
                          <button className="w-full text-left px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg transition-colors text-sm">
                            Connect with Mentor
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {filteredRecommendations.length === 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="bg-gray-100 p-4 rounded-full w-fit mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No recommendations found</h3>
              <p className="text-gray-600">Try selecting a different category or check back later for new recommendations.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Recommendations;