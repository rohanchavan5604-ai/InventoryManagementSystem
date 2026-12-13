import React, { useState, useEffect } from 'react';
import StaffNavbar from './StaffNavbar';
import ShowProducts from './ShowProducts';
import axios from 'axios';

export default function StaffDashboard() {

    const [productcount, setproductcount] = useState(0);
    const [categorycount, setcategorycount] = useState(0);
    const [stockincount, setstockincount] = useState(0);
    const [stockoutcount, setstockoutcount] = useState(0);

    // Fetch Dashboard Data
    useEffect(() => {

        // Total Products
        axios.get("http://localhost:8080/findallproduct")
            .then(response => {
                setproductcount(response.data.length);
            })
            .catch(error => alert(error));

        // Total Categories
        axios.get("http://localhost:8080/findallcategories")
            .then(response => {
                setcategorycount(response.data.length);
            })
            .catch(error => alert(error));

        // Total Stock IN and OUT
        axios.get("http://localhost:8080/findalltransaction")
            .then(response => {

                let data = response.data;

                setstockincount(
                    data.filter(t => t.transationtype == "IN").length
                );

                setstockoutcount(
                    data.filter(t => t.transationtype == "OUT").length
                );

            })
            .catch(error => alert(error));

    }, []);

    return (

        <div className="container-fluid mt-4">

            {/* Welcome Heading */}
            <h1
                className="text-center text-white p-3 rounded-4 shadow fw-bold"
                style={{
                    background: "linear-gradient(90deg, #6a11cb, #b721ff, #e05297)"
                }}>
                Welcome to Staff Dashboard
            </h1>

            {/* Staff Navbar */}
            <StaffNavbar />

            {/* Dashboard Overview */}
            <div className="container-fluid mt-4">

                <h2
                    className="text-center text-white fw-bold p-3 rounded-4 shadow mb-4"
                    style={{
                        background: "linear-gradient(110deg,#6366f1,#9333ea,#c026d3)"
                    }}>
                    Dashboard Overview
                </h2>

                <div className="row mt-4 g-4">

                    {/* Total Products */}
                    <div className="col-lg-3 col-md-6">
                        <div
                            className="card text-center text-white border-0 rounded-4 shadow-lg py-4"
                            style={{
                                background: "linear-gradient(135deg,#059669,#34d399)"
                            }}>
                            <h3 className="fw-bold">Total Products</h3>
                            <h1 className="fw-bold">{productcount}</h1>
                        </div>
                    </div>

                    {/* Total Categories */}
                    <div className="col-lg-3 col-md-6">
                        <div
                            className="card text-center text-white border-0 rounded-4 shadow-lg py-4"
                            style={{
                                background: "linear-gradient(135deg,#e11d48,#f472b6)"
                            }}>
                            <h3 className="fw-bold">Total Categories</h3>
                            <h1 className="fw-bold">{categorycount}</h1>
                        </div>
                    </div>

                    {/* Total Stock IN */}
                    <div className="col-lg-3 col-md-6">
                        <div
                            className="card text-center text-white border-0 rounded-4 shadow-lg py-4"
                            style={{
                                background: "linear-gradient(135deg,#d97706,#fbbf24)"
                            }}>
                            <h3 className="fw-bold">Total Stock In</h3>
                            <h1 className="fw-bold">{stockincount}</h1>
                        </div>
                    </div>

                    {/* Total Stock OUT */}
                    <div className="col-lg-3 col-md-6">
                        <div
                            className="card text-center text-white border-0 rounded-4 shadow-lg py-4"
                            style={{
                                background: "linear-gradient(135deg,#2563eb,#38bdf8)"
                            }}>
                            <h3 className="fw-bold">Total Stock Out</h3>
                            <h1 className="fw-bold">{stockoutcount}</h1>
                        </div>
                    </div>

                     {/* Show Products */}
                         <ShowProducts />

                </div>
            </div>

        </div>
    );
}