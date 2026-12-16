import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Login(props) {

    let [username, setusername] = useState("");
    let [password, setpassword] = useState("");
    let navigate = useNavigate();

    let submit = (e) => {
        e.preventDefault();

        let user = { username, password };

        axios.post("http://localhost:8080/login", user)
        .then((response) => {
            alert("Login Successfully");
            let loginuser = response.data;

            localStorage.setItem("userinfo",JSON.stringify(loginuser));
            localStorage.setItem("isloggedin","true");
            props.setisloggedin(true);

            if(loginuser.role.toLowerCase() == "admin") {
                navigate("/admindashboard");
            } else {
                navigate("/staffdashboard");
            }
        })
        .catch((error) => {
            alert(error.response.data);});
    }

    return (
        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center py-5"
        style={{background:"linear-gradient(135deg,#141e30,#243b55,#0d6efd)"}}>

            <div className="col-md-5 col-lg-4">

                <div className="card border-0 shadow-lg rounded-4 overflow-hidden">

                    <div className="card-header text-white text-center py-4 border-0"
                    style={{background:"linear-gradient(100deg,#0d6efd,#6610f2)"}}>
                        <h2 className="fw-bold mb-1">📦 Inventory System</h2>
                        <p className="mb-0">Welcome Back!</p>
                    </div>

                    <div className="card-body p-4 p-md-5">

                        <h3 className="text-center fw-bold mb-2">User Login</h3>
                        <p className="text-center text-muted mb-4">Login to access your account</p>

                        <form onSubmit={submit}>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">Username</label>
                                <input type="text" className="form-control form-control-lg rounded-3"
                                placeholder="Enter Username"
                                onChange={(e) => setusername(e.target.value)} required />
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">Password</label>
                                <input type="password" className="form-control form-control-lg rounded-3"
                                placeholder="Enter Password"
                                onChange={(e) => setpassword(e.target.value)} required />
                            </div>

                            <div className="text-end mb-4">
                                <Link to="/forgotpassword" className="text-primary text-decoration-none">
                                    Forgot Password?
                                </Link>
                            </div>

                            <div className="d-grid">
                                <button type="submit" className="btn btn-primary btn-lg rounded-3 fw-bold">
                                    Login →
                                </button>
                            </div>

                        </form>

                        <div className="text-center mt-4">
                            <p className="text-muted mb-2">Don't have an account?</p>
                            <button className="btn btn-outline-primary rounded-pill px-4"
                            onClick={() => navigate("/register")}>
                                New User? Register Here
                            </button>
                        </div>

                    </div>

                    <div className="card-footer text-center bg-light py-3">
                        <small className="text-muted">© 2026 Inventory Management System</small>
                    </div>

                </div>

            </div>
        </div>
    );
}