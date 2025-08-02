import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, Users, User, BarChart3, Target, TrendingUp, AlertTriangle } from 'lucide-react';
import { UserRole } from '../App';

interface HeaderProps {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ userRole, setUserRole }) => {
  const location = useLocation();
  
  const employeeNavItems = [
    { path: '/employee/assessment', label: 'Assessment', icon: Target },
    { path: '/employee/profile', label: 'My Profile', icon: User },
    { path: '/employee/recommendations', label: 'Recommendations', icon: TrendingUp },
    { path: '/employee/opportunities', label: 'Opportunities', icon: BarChart3 },
  ];

  const hrNavItems = [
    { path: '/hr/dashboard', label: 'Dashboard', icon: BarChart3 },
    { path: '/hr/analytics', label: 'Analytics', icon: TrendingUp },
    { path: '/hr/team-composition', label: 'Team Composition', icon: Users },
    { path: '/hr/retention-risk', label: 'Retention Risk', icon: AlertTriangle },
  ];

  const currentNavItems = userRole === 'employee' ? employeeNavItems : hrNavItems;

  if (location.pathname === '/') {
    return null;
  }

  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Genius Factor</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {currentNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setUserRole('employee')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  userRole === 'employee'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <User className="h-4 w-4 inline mr-2" />
                Employee
              </button>
              <button
                onClick={() => setUserRole('hr')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  userRole === 'hr'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Users className="h-4 w-4 inline mr-2" />
                HR Manager
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;