import React from 'react';
import Commonnavbar from './Commonnavbar';
import './Contactus.css';

export default function Contactus() {

    let sendMessage = (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been submitted.");
        e.target.reset();
    };

    return (
        <div className="contact-page">

            <Commonnavbar />

            <section className="contact-header">
                <span>GET IN TOUCH</span>
                <h1>Contact Us</h1>
                <p>We are here to help you. Let's connect and make your business smarter.</p>
            </section>

            <div className="container contact-container">
                <div className="row g-4">

                    <div className="col-lg-5">
                        <div className="contact-info-card">

                            <h2>Let's Talk!</h2>
                            <p className="contact-intro">
                                Have questions about our Inventory Management System?
                                Our team is always ready to help you.
                            </p>

                            <div className="contact-info-item">
                                <div className="contact-icon">📍</div>
                                <div>
                                    <h5>Our Address</h5>
                                    <p>Sangli, Maharashtra, India</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-icon">📧</div>
                                <div>
                                    <h5>Email Address</h5>
                                    <p>support@inventory.com</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-icon">📞</div>
                                <div>
                                    <h5>Phone Number</h5>
                                    <p>+91 9876543210</p>
                                </div>
                            </div>

                            <div className="contact-info-item">
                                <div className="contact-icon">🕒</div>
                                <div>
                                    <h5>Working Hours</h5>
                                    <p>Monday - Saturday</p>
                                    <p>9:00 AM - 6:00 PM</p>
                                </div>
                            </div>

                            <div className="contact-decoration">IMS</div>

                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="contact-form-card">

                            <div className="contact-form-header">
                                <h2>Send Us a Message</h2>
                                <p>Fill out the form below and get in touch with us.</p>
                            </div>

                            <form onSubmit={sendMessage}>

                                <div className="row">
                                    <div className="col-md-6 mb-4">
                                        <label className="form-label">Full Name</label>
                                        <input type="text" className="form-control"
                                            placeholder="Enter your full name" required />
                                    </div>

                                    <div className="col-md-6 mb-4">
                                        <label className="form-label">Email Address</label>
                                        <input type="email" className="form-control"
                                            placeholder="Enter your email" required />
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label">Subject</label>
                                    <input type="text" className="form-control"
                                        placeholder="Enter message subject" required />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label">Your Message</label>
                                    <textarea className="form-control" rows="5"
                                        placeholder="Write your message here..." required></textarea>
                                </div>

                                <button type="submit" className="contact-submit-btn">
                                    Send Message ➤
                                </button>

                            </form>
                        </div>
                    </div>

                </div>
            </div>

            <footer className="contact-footer">
                <h4>📦 Inventory Management System</h4>
                <p>Smart Inventory Solutions for Your Business</p>
                <hr />
                <small>© 2026 Inventory Management System. All Rights Reserved.</small>
            </footer>

        </div>
    );
}