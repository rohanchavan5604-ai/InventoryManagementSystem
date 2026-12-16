import React from 'react';
import { Link } from 'react-router-dom';
import Commonnavbar from './Commonnavbar';
import './Home.css';

export default function Home() {
    return (
        <div className="home-page">

            <Commonnavbar />

            <section className="premium-hero">
                <div className="container-fluid px-lg-5">
                    <div className="row align-items-center">

                        <div className="col-lg-6 hero-left">
                            <span className="hero-badge">✦ SMART INVENTORY SOLUTION</span>

                            <h1>
                                Manage Your
                                <span> Inventory </span>
                                Smarter & Faster
                            </h1>

                            <p className="hero-description">
                                Simplify your business operations with our powerful
                                Inventory Management System. Manage products, stock,
                                staff and transactions in one place.
                            </p>

                            <div className="hero-buttons">
                                <Link to="/login" className="premium-btn">
                                    Get Started →
                                </Link>

                                <Link to="/aboutus" className="outline-btn">
                                    Discover More
                                </Link>
                            </div>

                            <div className="hero-stats">
                                <div>
                                    <h3>Easy</h3>
                                    <p>Management</p>
                                </div>
                                <div>
                                    <h3>Smart</h3>
                                    <p>Tracking</p>
                                </div>
                                <div>
                                    <h3>Secure</h3>
                                    <p>Access</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6 hero-right">
                            <div className="inventory-visual">

                                <div className="floating-box box-one">📦</div>
                                <div className="floating-box box-two">🗃️</div>
                                <div className="floating-box box-three">📊</div>

                                <div className="dashboard-card">
                                    <div className="dashboard-header">
                                        <div>
                                            <h4>Inventory Dashboard</h4>
                                            <small>Business Overview</small>
                                        </div>
                                        <span className="status-dot"></span>
                                    </div>

                                    <div className="dashboard-stats">
                                        <div className="dashboard-item">
                                            <span>📦</span>
                                            <small>Total Products</small>
                                            <h3>Products</h3>
                                        </div>

                                        <div className="dashboard-item">
                                            <span>📈</span>
                                            <small>Stock Overview</small>
                                            <h3>Tracking</h3>
                                        </div>
                                    </div>

                                    <div className="chart-area">
                                        <div className="chart-heading">
                                            <h5>Inventory Activity</h5>
                                            <span>Overview</span>
                                        </div>

                                        <div className="chart-bars">
                                            <div style={{height:"45%"}}></div>
                                            <div style={{height:"75%"}}></div>
                                            <div style={{height:"55%"}}></div>
                                            <div style={{height:"90%"}}></div>
                                            <div style={{height:"65%"}}></div>
                                            <div style={{height:"100%"}}></div>
                                            <div style={{height:"80%"}}></div>
                                        </div>

                                        <div className="chart-labels">
                                            <span>Mon</span>
                                            <span>Tue</span>
                                            <span>Wed</span>
                                            <span>Thu</span>
                                            <span>Fri</span>
                                            <span>Sat</span>
                                            <span>Sun</span>
                                        </div>
                                    </div>

                                    <div className="dashboard-footer">
                                        <span>● System Active</span>
                                        <span>Inventory System</span>
                                    </div>
                                </div>

                                <div className="floating-label">✦ Smart Business Solution</div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="welcome-section">
                <div className="container">
                    <h2>Welcome to Our Platform</h2>
                    <p>A complete solution for managing your business inventory efficiently.</p>

                    <div className="row g-4 mt-4">
                        <div className="col-md-4">
                            <div className="home-card">
                                <h1>📦</h1>
                                <h4>Easy Management</h4>
                                <p>Manage all products in one place.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="home-card">
                                <h1>⚡</h1>
                                <h4>Fast Operations</h4>
                                <p>Save time with simple inventory operations.</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="home-card">
                                <h1>📈</h1>
                                <h4>Better Tracking</h4>
                                <p>Track stock and transactions easily.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features-section">
                <div className="container">
                    <h2>Explore Our Features</h2>
                    <p>Everything Your Business Needs in One System</p>

                    <div className="row g-4 mt-4">
                        {[
                            ["📦", "Product Management", "Add, update and manage products easily."],
                            ["📊", "Stock Management", "Manage stock IN and OUT transactions."],
                            ["👥", "Staff Management", "Manage staff details and accounts."],
                            ["📁", "Category Management", "Organize products into categories."],
                            ["📜", "Transaction History", "Track previous stock transactions."],
                            ["🔐", "Secure Login", "Access your account securely."]
                        ].map((item, index) => (
                            <div className="col-md-4" key={index}>
                                <div className="home-card">
                                    <h1>{item[0]}</h1>
                                    <h4>{item[1]}</h4>
                                    <p>{item[2]}</p>
                                    <Link to="/login" className="feature-link">Explore More →</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-cta">
                <h2>Ready to Manage Your Inventory?</h2>
                <p>Start managing your products and stock efficiently today.</p>
                <Link to="/register" className="cta-button">Create Account →</Link>
            </section>

            <footer className="home-footer">
                <h4>📦 Inventory Management System</h4>
                <p>Smart Inventory Solutions for Your Business</p>
                <p>📧 support@inventory.com | 📍 Sangli, Maharashtra</p>
                <hr />
                <small>© 2026 Inventory Management System. All Rights Reserved.</small>
            </footer>

        </div>
    );
}