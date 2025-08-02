import React from 'react';
import { User, Brain, Star, TrendingUp, Target, Award, Download, Share2 } from 'lucide-react';

const geniusFactors = [
  { name: 'Analytical Thinking', score: 92, color: 'blue', description: 'Exceptional ability to break down complex problems' },
  { name: 'Creative Innovation', score: 78, color: 'purple', description: 'Strong capacity for generating novel solutions' },
  { name: 'Strategic Planning', score: 85, color: 'green', description: 'Excellent long-term vision and planning skills' },
  { name: 'Team Leadership', score: 73, color: 'orange', description: 'Natural ability to guide and inspire others' },
  { name: 'Technical Expertise', score: 88, color: 'indigo', description: 'Deep knowledge in specialized technical areas' },
  { name: 'Communication', score: 82, color: 'pink', description: 'Clear and effective information sharing' },
  { name: 'Adaptability', score: 76, color: 'teal', description: 'Quick adjustment to changing circumstances' },
  { name: 'Problem Solving', score: 90, color: 'red', description: 'Systematic approach to resolving challenges' },
  { name: 'Collaboration', score: 79, color: 'yellow', description: 'Effective teamwork and partnership building' },
];

const Profile: React.FC = () => {
  const topFactors = geniusFactors
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const overallScore = Math.round(geniusFactors.reduce((sum, factor) => sum + factor.score, 0) / geniusFactors.length);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-full">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Your Genius Factor Profile</h1>
              <p className="text-gray-600">Comprehensive analysis of your unique strengths and capabilities</p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
              <Download className="h-4 w-4" />
              <span>Download</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Brain className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-gray-900">Overall Score</span>
            </div>
            <div className="text-3xl font-bold text-blue-600">{overallScore}%</div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Star className="h-6 w-6 text-green-600" />
              <span className="font-semibold text-gray-900">Top Factor</span>
            </div>
            <div className="text-lg font-bold text-green-600">{topFactors[0].name}</div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Target className="h-6 w-6 text-purple-600" />
              <span className="font-semibold text-gray-900">Profile Type</span>
            </div>
            <div className="text-lg font-bold text-purple-600">Analytical Leader</div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Award className="h-6 w-6 text-orange-600" />
              <span className="font-semibold text-gray-900">Rank</span>
            </div>
            <div className="text-lg font-bold text-orange-600">Top 15%</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Top Genius Factors */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Top Genius Factors</h2>
            
            <div className="space-y-6">
              {topFactors.map((factor, index) => (
                <div key={factor.name} className="relative">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 bg-${factor.color}-500 rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{factor.name}</h3>
                        <p className="text-sm text-gray-600">{factor.description}</p>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{factor.score}%</div>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`bg-${factor.color}-500 h-3 rounded-full transition-all duration-1000`}
                      style={{width: `${factor.score}%`}}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Career Insights */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Career Insights</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <TrendingUp className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Ideal Roles</h4>
                  <p className="text-sm text-gray-600">Senior Data Analyst, Business Intelligence Manager, Strategic Consultant</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Target className="h-5 w-5 text-blue-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Growth Areas</h4>
                  <p className="text-sm text-gray-600">Team Leadership, Creative Innovation, Public Speaking</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Award className="h-5 w-5 text-purple-500 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Strengths</h4>
                  <p className="text-sm text-gray-600">Data-driven decision making, Strategic thinking, Technical expertise</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-4">Personalized Development Plan</h3>
            <p className="text-blue-100 mb-4">
              Based on your genius factor profile, we've created a customized development roadmap.
            </p>
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-4 py-2 rounded-lg font-medium transition-colors">
              View Plan
            </button>
          </div>
        </div>
      </div>

      {/* All Genius Factors */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mt-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Genius Factor Analysis</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {geniusFactors.map((factor) => (
            <div key={factor.name} className="p-6 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">{factor.name}</h3>
                <span className="text-lg font-bold text-gray-700">{factor.score}%</span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                <div 
                  className={`bg-${factor.color}-500 h-2 rounded-full transition-all duration-1000`}
                  style={{width: `${factor.score}%`}}
                ></div>
              </div>
              
              <p className="text-sm text-gray-600">{factor.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;