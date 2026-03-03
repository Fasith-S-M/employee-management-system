import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmployeeForm.css';

const EmployeeForm = ({ initialData, onSubmit, isEdit }) => {
    const [formData, setFormData] = useState(initialData || {
        name: '',
        email: '',
        department: '',
        position: '',
        salary: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="form-container">
            <h2>{isEdit ? 'Edit Employee' : 'Add New Employee'}</h2>
            <form onSubmit={handleSubmit} className="employee-form">
                <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>

                <div className="form-row">
                    <div className="form-group half">
                        <label>Department</label>
                        <input type="text" name="department" value={formData.department} onChange={handleChange} required />
                    </div>
                    <div className="form-group half">
                        <label>Position</label>
                        <input type="text" name="position" value={formData.position} onChange={handleChange} required />
                    </div>
                </div>

                <div className="form-group">
                    <label>Salary (USD)</label>
                    <input type="number" name="salary" value={formData.salary} onChange={handleChange} required min="0" step="100" />
                </div>

                <div className="form-actions">
                    <button type="button" className="btn-cancel" onClick={() => navigate('/employees')}>Cancel</button>
                    <button type="submit" className="btn-submit">{isEdit ? 'Update Employee' : 'Create Employee'}</button>
                </div>
            </form>
        </div>
    );
};

export default EmployeeForm;
