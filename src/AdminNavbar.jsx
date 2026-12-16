import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminNavbar() {
return (
<nav className="navbar navbar-expand-xl bg-info p-2 rounded-4">
<div className="container-fluid">

<Link className="navbar-brand fw-bold fs-5" to="/">Inventory Management</Link>

<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
<span className="navbar-toggler-icon"></span>
</button>

<div className="collapse navbar-collapse" id="nav">
<ul className="navbar-nav ms-auto">

<li className="nav-item"><Link to="/addproduct" className="nav-link">Add Product</Link></li>
<li className="nav-item"><Link to="/viewproduct" className="nav-link">View Products</Link></li>
<li className="nav-item"><Link to="/categorymanagement" className="nav-link">Category Management</Link></li>
<li className="nav-item"><Link to="/stocktransaction" className="nav-link">Stock IN / OUT</Link></li>
<li className="nav-item"><Link to="/viewtransactionhistory" className="nav-link">Transaction History</Link></li>
<li className="nav-item"><Link to="/addstaff" className="nav-link">Add Staff</Link></li>
<li className="nav-item"><Link to="/viewstaff" className="nav-link">View Staff</Link></li>

</ul>
</div>
</div>
</nav>
)
}