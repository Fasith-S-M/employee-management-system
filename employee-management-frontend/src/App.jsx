import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { EmployeeProvider } from './context/EmployeeContext';

// Components
import Navbar from './components/Navbar';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import EmployeeListPage from './pages/EmployeeListPage';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';
import EmployeeDetailsPage from './pages/EmployeeDetailsPage';

import './App.css';

// A simple layout wrapper for authenticated routes
const AuthLayout = ({ children }) => (
  <div className="app-layout">
    <Navbar />
    <main className="main-content">
      {children}
    </main>
  </div>
);

function App() {
  return (
    <Router>
      <EmployeeProvider>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Protected Routes (mocked) */}
          <Route path="/dashboard" element={
            <AuthLayout><DashboardPage /></AuthLayout>
          } />
          <Route path="/employees" element={
            <AuthLayout><EmployeeListPage /></AuthLayout>
          } />
          <Route path="/employees/add" element={
            <AuthLayout><AddEmployeePage /></AuthLayout>
          } />
          <Route path="/employees/edit/:id" element={
            <AuthLayout><EditEmployeePage /></AuthLayout>
          } />
          <Route path="/employees/:id" element={
            <AuthLayout><EmployeeDetailsPage /></AuthLayout>
          } />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </EmployeeProvider>
    </Router>
  );
}

export default App;
