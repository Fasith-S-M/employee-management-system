import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { EmployeeContext } from '../context/EmployeeContext';
import './DashboardPage.css';

const DashboardPage = () => {
    const { employees, loading } = useContext(EmployeeContext);

    const totalEmployees = employees.length;
    const departments = [...new Set(employees.map(emp => emp.department))].length;
    const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);

    return (
        <div className="dashboard-container">
            <h1>Dashboard Overview</h1>
            {loading ? (
                <p>Loading summary...</p>
            ) : (
                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Employees</h3>
                        <p className="stat-value">{totalEmployees}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Departments</h3>
                        <p className="stat-value">{departments}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Total Payroll</h3>
                        <p className="stat-value">${totalSalary.toLocaleString()}</p>
                    </div>
                </div>
            )}

            <div className="quick-actions">
                <h2>Quick Actions</h2>
                <div className="action-links">
                    <Link to="/employees" className="action-btn">View All Employees</Link>
                    <Link to="/employees/add" className="action-btn primary">Add New Employee</Link>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
