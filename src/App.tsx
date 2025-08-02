import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import EmployeeAssessment from './pages/employee/Assessment';
import EmployeeProfile from './pages/employee/Profile';
import EmployeeRecommendations from './pages/employee/Recommendations';
import EmployeeOpportunities from './pages/employee/Opportunities';
import HRDashboard from './pages/hr/Dashboard';
import HRAnalytics from './pages/hr/Analytics';
import HRTeamComposition from './pages/hr/TeamComposition';
import HRRetentionRisk from './pages/hr/RetentionRisk';

export type UserRole = 'employee' | 'hr';

function App() {
  const [userRole, setUserRole] = useState<UserRole>('employee');

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header userRole={userRole} setUserRole={setUserRole} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          {/* Employee Routes */}
          <Route path="/employee/assessment" element={<EmployeeAssessment />} />
          <Route path="/employee/profile" element={<EmployeeProfile />} />
          <Route path="/employee/recommendations" element={<EmployeeRecommendations />} />
          <Route path="/employee/opportunities" element={<EmployeeOpportunities />} />
          
          {/* HR Routes */}
          <Route path="/hr/dashboard" element={<HRDashboard />} />
          <Route path="/hr/analytics" element={<HRAnalytics />} />
          <Route path="/hr/team-composition" element={<HRTeamComposition />} />
          <Route path="/hr/retention-risk" element={<HRRetentionRisk />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;