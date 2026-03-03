import React, { createContext, useState, useEffect } from 'react';
import { getAllEmployees } from '../services/employeeService';

export const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    const refreshEmployees = async () => {
        setLoading(true);
        try {
            const response = await getAllEmployees();
            setEmployees(response.data);
        } catch (error) {
            console.error('Error fetching employees:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshEmployees();
    }, []);

    return (
        <EmployeeContext.Provider value={{ employees, setEmployees, loading, refreshEmployees }}>
            {children}
        </EmployeeContext.Provider>
    );
};
