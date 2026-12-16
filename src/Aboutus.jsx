import React from 'react';
import Commonnavbar from './Commonnavbar';

export default function Aboutus() {
    return (
        <div className="bg-light min-vh-100">

            <Commonnavbar />

            <div className="container-fluid text-center text-white py-5" style={{ background: "linear-gradient(135deg,#0d6efd,#6610f2)" }}>
                <h1 className="display-4 fw-bold">About Our Company</h1>
                <p className="lead">Smart Inventory Management for Better Business Growth</p>
            </div>

            <div className="container py-5">
                <div className="card shadow border-0 rounded-4 p-4 p-md-5">
                    <h2 className="text-primary fw-bold text-center mb-4">Who We Are</h2>
                    <p className="text-muted fs-5 text-center">
                        Inventory Management System is a smart and user-friendly web application designed to help businesses manage their products, stock, staff and transactions efficiently.
                        Our system simplifies daily inventory operations and helps businesses maintain accurate records.
                    </p>

                    <div className="row g-4 mt-4">

                        <div className="col-md-6">
                            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
                                <div className="display-4">🎯</div>
                                <h3 className="text-primary fw-bold mt-3">Our Mission</h3>
                                <p className="text-muted">
                                    Our mission is to provide a simple, reliable and efficient inventory management solution that saves time, reduces manual work and improves business productivity.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="card h-100 border-0 shadow-sm rounded-4 p-4 text-center">
                                <div className="display-4">🚀</div>
                                <h3 className="text-success fw-bold mt-3">Our Vision</h3>
                                <p className="text-muted">
                                    Our vision is to make inventory management easier through technology and provide businesses with better control over their products, stock and operations.
                                </p>
                            </div>
                        </div>

                    </div>

                    <h2 className="text-primary text-center fw-bold mt-5 mb-4">Our Features</h2>

                    <div className="row g-4">

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-4 p-4 text-center">
                                <div className="display-4">📦</div>
                                <h5 className="fw-bold mt-3">Product Management</h5>
                                <p className="text-muted">Add, update, view and manage product details easily.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-4 p-4 text-center">
                                <div className="display-4">📊</div>
                                <h5 className="fw-bold mt-3">Stock Management</h5>
                                <p className="text-muted">Manage stock IN and OUT and maintain quantity records.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-4 p-4 text-center">
                                <div className="display-4">👥</div>
                                <h5 className="fw-bold mt-3">Staff Management</h5>
                                <p className="text-muted">Maintain staff information and manage staff accounts.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-4 p-4 text-center">
                                <div className="display-4">📁</div>
                                <h5 className="fw-bold mt-3">Category Management</h5>
                                <p className="text-muted">Organize products into different categories.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-4 p-4 text-center">
                                <div className="display-4">📜</div>
                                <h5 className="fw-bold mt-3">Transaction History</h5>
                                <p className="text-muted">View and track previous stock transactions.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-4 p-4 text-center">
                                <div className="display-4">🔐</div>
                                <h5 className="fw-bold mt-3">User Authentication</h5>
                                <p className="text-muted">Provide separate login access for registered users.</p>
                            </div>
                        </div>

                    </div>

                    <div className="bg-primary text-white rounded-4 text-center p-4 mt-5">
                        <h3 className="fw-bold">Why Choose Our System?</h3>
                        <p className="mb-0 fs-5">
                            Easy to Use | Time Saving | Better Stock Control | Organized Records
                        </p>
                    </div>

                </div>
            </div>

            <footer className="bg-dark text-white text-center py-4">
                <h5 className="fw-bold">Inventory Management System</h5>
                <p className="mb-0">Making Inventory Management Simple and Efficient.</p>
            </footer>

        </div>
    );
}