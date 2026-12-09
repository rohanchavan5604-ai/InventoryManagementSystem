import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminNavbar() {
    return (
        <div>
            <nav class="navbar navbar-expand-lg navbar-info bg-info p-4">
                <div class="container-fluid">
                    <a class="navbar-brand" href="#">Inventory Management</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                                <Link to="/addproduct" className="nav-link">Add Product</Link>
                            </li>
                            <li class="nav-item">
                                <Link to="/viewproduct" className="nav-link">View Products</Link>
                            </li>
                            <li class="nav-item">
                                <Link to="/categorymanagement" className="nav-link">Category Management</Link>
                            </li>
                            <li class="nav-item">
                                <Link to="/stocktransaction" className="nav-link">Stock IN / Stock OUT</Link>
                            </li>
                            <li class="nav-item">
                                <Link to="/viewtransactionhistory" className="nav-link">View Transaction History</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}
