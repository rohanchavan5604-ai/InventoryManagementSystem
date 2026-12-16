import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './navbar.css'

export default function StaffNavbar(props) {
    let user = JSON.parse(localStorage.getItem("userinfo"));
    let navigate = useNavigate();

    let logout = () => {
        localStorage.removeItem("userinfo");
        // localStorage.removeItem("isloggedin")
        props.setisloggedin(false);

        navigate("/");
    }

    return (
        <nav className="navbar navbar-expand-xl">
            <div className="container-fluid">

                <Link className="navbar-brand" to="/">Inventory Management</Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#staffNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="staffNavbar">
                    <ul className="navbar-nav">
                        <li className="nav-item"><Link to="/showproducts" className="nav-link">Show Products</Link></li>
                        <li className="nav-item"><Link to="/stocktransaction" className="nav-link">Stock IN / Stock OUT</Link></li>
                        <li className="nav-item"><Link to="/viewtransactionhistory" className="nav-link">View Transaction History</Link></li>
                    </ul>

                    <span className="nav-welcome">Welcome, {user?.firstname || "Staff"} 👋</span>
                    <button className="nav-logout" onClick={logout}>Logout</button>
                </div>
            </div>
        </nav>
    )
}