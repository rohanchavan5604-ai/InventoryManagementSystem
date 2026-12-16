import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function RegisterUser() {

    let [firstname, setfirstname] = useState("");
    let [lastname, setlastname] = useState("");
    let [email, setemail] = useState("");
    let [contactno, setcontactno] = useState("");
    let [username, setusername] = useState("");
    let [password, setpassword] = useState("");
    let [confirmpassword, setconfirmpassword] = useState("");
    let [staffid, setstaffid] = useState(0);

    let navigate = useNavigate();

    let register = (e) => {
        e.preventDefault();

        axios.get(`http://localhost:8080/findstaffbyid?staffid=${staffid}`)
        .then((response) => {

            let arr = Object.keys(response.data);

            if (arr.length == 0) {
                alert("Enter valid staffid");
                return;
            }
            else {
                if (password != confirmpassword) {
                    alert("Password must be same as confirm password...");
                    return;
                }

                let user = { firstname, lastname, staffid, email, contactno, username, password };

                axios.post("http://localhost:8080/register", user)
                .then((response) => {
                    if(response.data == "Registration Successfully") {
                        alert("Registration Successfully");
                        navigate("/login");
                    }
                })
                .catch((error) => { alert(error); });
            }
        })
        .catch((error) => { alert("Invalid Staff ID"); });
    }

    return (
        <div className="container-fluid min-vh-100 py-5 d-flex align-items-center"
        style={{background:"linear-gradient(135deg,#141e30,#243b55,#0d6efd)"}}>

            <div className="container">
                <div className="row justify-content-center align-items-center">

                    <div className="col-lg-5 text-white mb-4 mb-lg-0">
                        <h1 className="display-4 fw-bold">Join Our Inventory System</h1>
                        <p className="fs-5 text-white-50 mt-3">
                            Create your account and manage products, stock, staff and transactions easily.
                        </p>

                        <div className="mt-4">
                            <h5>📦 Product Management</h5>
                            <h5>📊 Stock Tracking</h5>
                            <h5>👥 Staff Management</h5>
                            <h5>🔐 Secure Login</h5>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

                            <div className="card-header text-white text-center py-4 border-0"
                            style={{background:"linear-gradient(100deg,#0d6efd,#6610f2)"}}>
                                <h2 className="fw-bold mb-1">Create Account</h2>
                                <p className="mb-0">Register as a Staff User</p>
                            </div>

                            <div className="card-body p-4 p-md-5">

                                <form onSubmit={register}>

                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label fw-semibold">First Name</label>
                                            <input type="text" className="form-control form-control-lg"
                                            placeholder="First Name"
                                            onChange={(e) => setfirstname(e.target.value)} required />
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label className="form-label fw-semibold">Last Name</label>
                                            <input type="text" className="form-control form-control-lg"
                                            placeholder="Last Name"
                                            onChange={(e) => setlastname(e.target.value)} required />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Email Address</label>
                                        <input type="email" className="form-control form-control-lg"
                                        placeholder="Enter Email"
                                        onChange={(e) => setemail(e.target.value)} required />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Contact Number</label>
                                        <input type="tel" className="form-control form-control-lg"
                                        placeholder="Enter Contact Number"
                                        onChange={(e) => setcontactno(e.target.value)} required />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Username</label>
                                        <input type="text" className="form-control form-control-lg"
                                        placeholder="Choose Username"
                                        onChange={(e) => setusername(e.target.value)} required />
                                    </div>

                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label fw-semibold">Password</label>
                                            <input type="password" className="form-control form-control-lg"
                                            placeholder="Password"
                                            onChange={(e) => setpassword(e.target.value)} required />
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label className="form-label fw-semibold">Confirm Password</label>
                                            <input type="password" className="form-control form-control-lg"
                                            placeholder="Confirm Password"
                                            onChange={(e) => setconfirmpassword(e.target.value)} required />
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">Staff ID</label>
                                        <input type="number" className="form-control form-control-lg"
                                        placeholder="Enter Valid Staff ID"
                                        onChange={(e) => setstaffid(e.target.value)} required />
                                    </div>

                                    <div className="d-grid">
                                        <button type="submit" className="btn btn-primary btn-lg rounded-3 fw-bold">
                                            Register Now →
                                        </button>
                                    </div>

                                </form>

                                <div className="text-center mt-4">
                                    <p className="text-muted mb-2">Already have an account?</p>
                                    <button className="btn btn-outline-primary rounded-pill px-4"
                                    onClick={() => navigate("/login")}>
                                        Login Here
                                    </button>
                                </div>

                            </div>

                            <div className="card-footer bg-light text-center py-3">
                                <small className="text-muted">© 2026 Inventory Management System</small>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}