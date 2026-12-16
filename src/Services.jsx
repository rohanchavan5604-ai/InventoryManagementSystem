import React from 'react';
import { Link } from 'react-router-dom';
import Commonnavbar from './Commonnavbar';

export default function Services() {
    return (
        <div className="bg-light min-vh-100">

            <Commonnavbar/>

            <div className="container-fluid text-white text-center py-5"
            style={{background:"linear-gradient(120deg,#141e30,#243b55,#0d6efd)"}}>
                <div className="container py-4">
                    <h1 className="display-4 fw-bold">Our Services</h1>
                    <p className="fs-5 text-white-50">Smart Solutions for Better Inventory Management</p>
                </div>
            </div>

            <div className="container py-5">

                <div className="text-center mb-5">
                    <h2 className="fw-bold text-primary">What We Offer</h2>
                    <p className="text-muted fs-5">Manage your entire business inventory with our powerful services.</p>
                </div>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card border-0 shadow-lg rounded-4 p-4 text-center h-100">
                            <div className="display-1">📦</div>
                            <h4 className="fw-bold mt-3">Product Management</h4>
                            <p className="text-muted">Add, update, delete and view products easily. Keep all product information organized in one place.</p>
                            <Link to="/login" className="btn btn-outline-primary rounded-pill mt-auto">Explore More →</Link>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-lg rounded-4 p-4 text-center h-100">
                            <div className="display-1">📊</div>
                            <h4 className="fw-bold mt-3">Stock Management</h4>
                            <p className="text-muted">Manage stock IN and OUT transactions and maintain accurate stock records.</p>
                            <Link to="/login" className="btn btn-outline-success rounded-pill mt-auto">Explore More →</Link>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-lg rounded-4 p-4 text-center h-100">
                            <div className="display-1">👥</div>
                            <h4 className="fw-bold mt-3">Staff Management</h4>
                            <p className="text-muted">Add staff members, manage their details and create user accounts.</p>
                            <Link to="/login" className="btn btn-outline-warning rounded-pill mt-auto">Explore More →</Link>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-lg rounded-4 p-4 text-center h-100">
                            <div className="display-1">📁</div>
                            <h4 className="fw-bold mt-3">Category Management</h4>
                            <p className="text-muted">Organize products into different categories for easy identification and management.</p>
                            <Link to="/login" className="btn btn-outline-danger rounded-pill mt-auto">Explore More →</Link>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-lg rounded-4 p-4 text-center h-100">
                            <div className="display-1">📜</div>
                            <h4 className="fw-bold mt-3">Transaction History</h4>
                            <p className="text-muted">View previous stock transactions and track inventory activities.</p>
                            <Link to="/login" className="btn btn-outline-info rounded-pill mt-auto">Explore More →</Link>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0 shadow-lg rounded-4 p-4 text-center h-100">
                            <div className="display-1">🔐</div>
                            <h4 className="fw-bold mt-3">User Authentication</h4>
                            <p className="text-muted">Login securely with your username and password to access your account.</p>
                            <Link to="/login" className="btn btn-outline-dark rounded-pill mt-auto">Login Now →</Link>
                        </div>
                    </div>

                </div>
            </div>

            <div className="container-fluid text-center text-white py-5"
            style={{background:"linear-gradient(120deg,#0d6efd,#6610f2)"}}>
                <h2 className="fw-bold">Ready to Get Started?</h2>
                <p className="fs-5 mt-3">Experience smarter and easier inventory management.</p>
                <Link to="/register" className="btn btn-light btn-lg rounded-pill px-5 fw-bold mt-3">Create Account</Link>
            </div>

            <footer className="bg-dark text-white text-center py-4">
                <h5 className="fw-bold">📦 Inventory Management System</h5>
                <p className="text-white-50 mb-1">Smart Inventory Solutions for Your Business</p>
                <small className="text-white-50">© 2026 Inventory Management System. All Rights Reserved.</small>
            </footer>

        </div>
    );
}