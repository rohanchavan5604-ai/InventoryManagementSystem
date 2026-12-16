import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './navbar.css'

export default function AdminNavbar(props) {
    let user = JSON.parse(localStorage.getItem("userinfo"));
    let navigate = useNavigate();

    let logout = () => {
        localStorage.removeItem("userinfo");
        // localStorage.removeItem("isloggedin");
        props.setisloggedin(false);
        navigate("/");
    }

    return (
        <nav className="navbar navbar-expand-xl">
            <div className="container-fluid">

                <Link className="navbar-brand" to="/">Inventory Management</Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#adminNavbar">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="adminNavbar">
                    <ul className="navbar-nav">
                        <li className="nav-item"><Link to="/addproduct" className="nav-link">Add Product</Link></li>
                        <li className="nav-item"><Link to="/viewproduct" className="nav-link">View Products</Link></li>
                        <li className="nav-item"><Link to="/categorymanagement" className="nav-link">Category Management</Link></li>
                        <li className="nav-item"><Link to="/stocktransaction" className="nav-link">Stock IN / OUT</Link></li>
                        <li className="nav-item"><Link to="/viewtransactionhistory" className="nav-link">Transaction History</Link></li>
                        <li className="nav-item"><Link to="/addstaff" className="nav-link">Add Staff</Link></li>
                        <li className="nav-item"><Link to="/viewstaff" className="nav-link">View Staff</Link></li>
                    </ul>

                    <span className="nav-welcome">Welcome, {user?.firstname || "Admin"} 👋</span>
                    <button className="nav-logout" onClick={logout}>Logout</button>
                </div>
            </div>
        </nav>
    )
}