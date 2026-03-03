import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Simple mock logout
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/dashboard">EMS Dashboard</Link>
            </div>
            <ul className="navbar-nav">
                <li><Link to="/employees">Employees List</Link></li>
                <li><Link to="/employees/add">Add Employee</Link></li>
                <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
            </ul>
        </nav>
    );
};

export default Navbar;
