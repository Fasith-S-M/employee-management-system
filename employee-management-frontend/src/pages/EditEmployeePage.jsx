import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { getEmployeeById, updateEmployee } from '../services/employeeService';
import { EmployeeContext } from '../context/EmployeeContext';

const EditEmployeePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { refreshEmployees } = useContext(EmployeeContext);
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

    const handleUpdate = async (employeeData) => {
        try {
            await updateEmployee(id, employeeData);
            refreshEmployees();
            navigate('/employees');
        } catch (error) {
            console.error('Error updating employee:', error);
            alert('Failed to update employee');
        }
    };

    if (loading) return <div className="page-container"><p>Loading employee data...</p></div>;

    return (
        <div className="page-container">
            <EmployeeForm initialData={employee} onSubmit={handleUpdate} isEdit={true} />
        </div>
    );
};

export default EditEmployeePage;
