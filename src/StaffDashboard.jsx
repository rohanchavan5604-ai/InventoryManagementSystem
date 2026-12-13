import React from 'react';
import AdminNavbar from './AdminNavbar';
import ShowProducts from './ShowProducts';

export default function StaffDashboard() {
    return (
        <div className="container-fluid mt-4">
            <h1 className="text-center text-white p-2 rounded-4 shadow fw-bold " style={{background:"linear-gradient(90deg, #6a11cb, #b721ff, #e05297)"}}>
        Welcome to Staff Dashboard</h1>
            <AdminNavbar />
            <ShowProducts />
        </div>
    );
}