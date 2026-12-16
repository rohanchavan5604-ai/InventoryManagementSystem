import React from 'react';
import { Link } from 'react-router-dom';
import './Commonnavbar.css';

export default function Commonnavbar() {
    return (
        <nav className="common-navbar navbar navbar-expand-lg">
            <div className="common-nav-container">

                <Link className="common-brand" to="/">
                <span className="brand-icon">📦</span>
                 <span className="brand-text">
                <span className="brand-title">Inventory Management</span>
               <span className="brand-tagline">SMART STOCK SOLUTIONS</span>
                </span>
                </Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#commonNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="commonNav">
                    <ul className="common-nav-links">

                        <li><Link to="/" className="common-link">Home</Link></li>
                        <li><Link to="/aboutus" className="common-link">About Us</Link></li>
                        <li><Link to="/contactus" className="common-link">Contact Us</Link></li>
                        <li><Link to="/services" className="common-link">Services</Link></li>

                        <li><Link to="/login" className="common-login">Login</Link></li>
                        <li><Link to="/register" className="common-register">Register Now →</Link></li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}