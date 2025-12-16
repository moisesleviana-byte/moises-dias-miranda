import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import Payments from './pages/Payments';
import Evaluation from './pages/Evaluation';
import TeamDraw from './pages/TeamDraw';
import Attendance from './pages/Attendance';
import Tactics from './pages/Tactics';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen w-full max-w-md mx-auto relative shadow-2xl overflow-hidden bg-background-light dark:bg-background-dark">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/evaluation" element={<Evaluation />} />
          <Route path="/draw" element={<TeamDraw />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/tactics" element={<Tactics />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;