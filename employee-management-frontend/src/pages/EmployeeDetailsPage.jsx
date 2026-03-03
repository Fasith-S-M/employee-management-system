import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getEmployeeById, deleteEmployee } from '../services/employeeService';
import './EmployeeDetailsPage.css';

const EmployeeDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const response = await getEmployeeById(id);
                setEmployee(response.data);
            } catch (error) {
                console.error('Error fetching employee:', error);
                alert('Employee not found');
                navigate('/employees');
            } finally {
                setLoading(false);
            }
        };
        fetchEmployee();
    }, [id, navigate]);

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await deleteEmployee(id);
                navigate('/employees');
            } catch (error) {
                console.error('Error deleting employee:', error);
                alert('Failed to delete employee');
            }
        }
    };

    if (loading) return <div className="page-container"><p>Loading employee details...</p></div>;
    if (!employee) return null;

    return (
        <div className="page-container">
            <div className="details-card">
                <div className="details-header">
                    <h2>{employee.name}</h2>
                    <span className="badge">{employee.department}</span>
                </div>

                <div className="details-body">
                    <div className="detail-group">
                        <label>Email Address</label>
                        <p>{employee.email}</p>
                    </div>
                    <div className="detail-group">
                        <label>Position Title</label>
                        <p>{employee.position}</p>
                    </div>
                    <div className="detail-group">
                        <label>Salary</label>
                        <p className="salary-text">${employee.salary.toLocaleString()}</p>
                    </div>
                </div>

                <div className="details-actions">
                    <Link to="/employees" className="btn-back">Back to List</Link>
                    <div className="action-buttons">
                        <Link to={`/employees/edit/${employee.id}`} className="btn-edit">Edit Employee</Link>
                        <button onClick={handleDelete} className="btn-delete">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDetailsPage;
