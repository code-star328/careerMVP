import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, DollarSign, Users, TrendingUp, Search, Filter } from 'lucide-react';

const opportunities = [
  {
    id: 1,
    title: 'Senior Data Analyst',
    department: 'Business Intelligence',
    location: 'New York, NY',
    type: 'Full-time',
    level: 'Senior',
    salary: '$85,000 - $105,000',
    match: 94,
    posted: '2 days ago',
    applicants: 12,
    description: 'Lead data analysis initiatives and provide strategic insights to executive team.',
    requirements: ['5+ years experience', 'Advanced SQL', 'Python/R', 'Data visualization'],
    benefits: ['Health Insurance', '401k Match', 'Flexible PTO', 'Remote Work Options']
  },
  {
    id: 2,
    title: 'Business Intelligence Manager',
    department: 'Analytics',
    location: 'San Francisco, CA',
    type: 'Full-time',
    level: 'Manager',
    salary: '$110,000 - $130,000',
    match: 89,
    posted: '1 week ago',
    applicants: 8,
    description: 'Manage BI team and drive data-driven decision making across the organization.',
    requirements: ['Management experience', 'BI tools expertise', 'Strategic thinking', 'Team leadership'],
    benefits: ['Equity Package', 'Premium Health', 'Learning Budget', 'Stock Options']
  },
  {
    id: 3,
    title: 'Data Strategy Consultant',
    department: 'Strategy',
    location: 'Chicago, IL',
    type: 'Contract',
    level: 'Senior',
    salary: '$95,000 - $115,000',
    match: 91,
    posted: '3 days ago',
    applicants: 15,
    description: 'Develop comprehensive data strategies for enterprise clients.',
    requirements: ['Consulting experience', 'Data architecture', 'Client management', 'Presentation skills'],
    benefits: ['Flexible Schedule', 'Travel Opportunities', 'Professional Development', 'Performance Bonus']
  },
  {
    id: 4,
    title: 'Product Analytics Lead',
    department: 'Product',
    location: 'Austin, TX',
    type: 'Full-time',
    level: 'Lead',
    salary: '$100,000 - $120,000',
    match: 86,
    posted: '5 days ago',
    applicants: 9,
    description: 'Drive product insights and analytics for our flagship products.',
    requirements: ['Product analytics', 'A/B testing', 'Growth metrics', 'Cross-functional collaboration'],
    benefits: ['Stock Options', 'Unlimited PTO', 'Health & Wellness', 'Team Events']
  }
];

const Opportunities: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOpportunity, setSelectedOpportunity] = useState<number | null>(null);
  const [filters, setFilters] = useState({
    department: '',
    location: '',
    type: '',
    level: ''
  });

  const filteredOpportunities = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opp.department.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilters = (!filters.department || opp.department === filters.department) &&
                          (!filters.location || opp.location.includes(filters.location)) &&
                          (!filters.type || opp.type === filters.type) &&
                          (!filters.level || opp.level === filters.level);
    
    return matchesSearch && matchesFilters;
  });

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'text-green-600 bg-green-100';
    if (match >= 80) return 'text-blue-600 bg-blue-100';
    return 'text-orange-600 bg-orange-100';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl">
            <Briefcase className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Internal Opportunities</h1>
            <p className="text-gray-600">Discover roles that match your Genius Factor profile</p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Briefcase className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-gray-900">Open Positions</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">{opportunities.length}</div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <TrendingUp className="h-6 w-6 text-green-600" />
              <span className="font-semibold text-gray-900">Avg Match</span>
            </div>
            <div className="text-2xl font-bold text-green-600">90%</div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Users className="h-6 w-6 text-purple-600" />
              <span className="font-semibold text-gray-900">Applications</span>
            </div>
            <div className="text-2xl font-bold text-purple-600">3 Active</div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-xl">
            <div className="flex items-center space-x-3 mb-2">
              <Clock className="h-6 w-6 text-orange-600" />
              <span className="font-semibold text-gray-900">Response Time</span>
            </div>
            <div className="text-lg font-bold text-orange-600">2-3 days</div>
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
              placeholder="Search opportunities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filters.department}
              onChange={(e) => setFilters(prev => ({...prev, department: e.target.value}))}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Departments</option>
              <option value="Business Intelligence">Business Intelligence</option>
              <option value="Analytics">Analytics</option>
              <option value="Strategy">Strategy</option>
              <option value="Product">Product</option>
            </select>
            
            <select
              value={filters.level}
              onChange={(e) => setFilters(prev => ({...prev, level: e.target.value}))}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Levels</option>
              <option value="Senior">Senior</option>
              <option value="Manager">Manager</option>
              <option value="Lead">Lead</option>
            </select>
          </div>
        </div>
      </div>

      {/* Opportunities Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {filteredOpportunities.map((opportunity) => (
          <div key={opportunity.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {opportunity.department}
                  </span>
                  <div className={`px-3 py-1 rounded-full text-sm font-bold ${getMatchColor(opportunity.match)}`}>
                    {opportunity.match}% Match
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {opportunity.title}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  {opportunity.description}
                </p>
                
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{opportunity.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4" />
                    <span>{opportunity.salary}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{opportunity.posted}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>{opportunity.applicants} applicants</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={() => setSelectedOpportunity(selectedOpportunity === opportunity.id ? null : opportunity.id)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                View Details
              </button>
              
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
                  Save
                </button>
                <button className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
                  Apply Now
                </button>
              </div>
            </div>
            
            {selectedOpportunity === opportunity.id && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Requirements:</h4>
                    <ul className="space-y-2">
                      {opportunity.requirements.map((req, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Benefits:</h4>
                    <ul className="space-y-2">
                      {opportunity.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      
      {filteredOpportunities.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="bg-gray-100 p-4 rounded-full w-fit mx-auto mb-4">
            <Briefcase className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No opportunities found</h3>
          <p className="text-gray-600">Try adjusting your search criteria or check back later for new openings.</p>
        </div>
      )}
    </div>
  );
};

export default Opportunities;