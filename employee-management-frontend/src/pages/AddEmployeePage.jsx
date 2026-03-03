import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { createEmployee } from '../services/employeeService';
import { EmployeeContext } from '../context/EmployeeContext';

const AddEmployeePage = () => {
    const navigate = useNavigate();
    const { refreshEmployees } = useContext(EmployeeContext);

    const handleAdd = async (employeeData) => {
        try {
            await createEmployee(employeeData);
            refreshEmployees();
            navigate('/employees');
        } catch (error) {
            console.error('Error adding employee:', error);
            alert('Failed to add employee');
        }
    };

    return (
        <div className="page-container">
            <EmployeeForm onSubmit={handleAdd} isEdit={false} />
        </div>
    );
};

export default AddEmployeePage;
