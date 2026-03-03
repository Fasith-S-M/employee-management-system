import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { EmployeeContext } from '../context/EmployeeContext';
import { deleteEmployee } from '../services/employeeService';
import './EmployeeListPage.css';

const EmployeeListPage = () => {
    const { employees, loading, refreshEmployees } = useContext(EmployeeContext);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await deleteEmployee(id);
                refreshEmployees(); // Refresh the list
            } catch (error) {
                console.error('Error deleting employee:', error);
                alert('Failed to delete employee');
            }
        }
    };

    if (loading) return <div className="page-container"><p>Loading employees...</p></div>;

    return (
        <div className="page-container">
            <div className="header-actions">
                <h2>Employee Directory</h2>
                <Link to="/employees/add" className="btn-primary">Add Employee</Link>
            </div>

            <div className="table-container">
                <table className="employee-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Position</th>
                            <th>Salary</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp.id}>
                                <td>{emp.name}</td>
                                <td>{emp.email}</td>
                                <td>{emp.department}</td>
                                <td>{emp.position}</td>
                                <td>${emp.salary.toLocaleString()}</td>
                                <td className="action-cells">
                                    <Link to={`/employees/${emp.id}`} className="btn-icon view">View</Link>
                                    <Link to={`/employees/edit/${emp.id}`} className="btn-icon edit">Edit</Link>
                                    <button onClick={() => handleDelete(emp.id)} className="btn-icon delete">Delete</button>
                                </td>
                            </tr>
                        ))}
                        {employees.length === 0 && (
                            <tr>
                                <td colSpan="6" className="empty-state">No employees found. Add one!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EmployeeListPage;
