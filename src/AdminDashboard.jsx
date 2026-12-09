import React from 'react'
import AdminNavbar from './AdminNavbar'
import { useState, useEffect } from 'react'
import axios from 'axios'

export default function AdminDashboard() {

    let [productcount,setproductcount] = useState(0);
    let [categorycount,setcategorycount] = useState(0);
    let [stockincount,setstockincount] = useState(0);
    let [stockoutcount,setstockoutcount] = useState(0);

    useEffect(()=>{
        axios.get("http://localhost:8080/findallproduct")
        .then(response => setproductcount(response.data.length))
        .catch(error => alert(error));

        axios.get("http://localhost:8080/findallcategories")
        .then(response => setcategorycount(response.data.length))
        .catch(error => alert(error));

        axios.get("http://localhost:8080/findalltransaction")
        .then(response => {
            let data = response.data;
            setstockincount(data.filter(t => t.transationtype == "IN").length);
            setstockoutcount(data.filter(t => t.transationtype == "OUT").length);
        })
        .catch(error => alert(error));
    },[]);

    return (
        <div className="container-fluid min-vh-100 py-3" style={{backgroundColor:"#f0f4ff"}}>

            <h1 className="text-center text-white fw-bold p-4 rounded-4 shadow mb-3"
                style={{background:"linear-gradient(110deg,#6d28d9,#c026d3,#ec4899)"}}>
                Welcome to the Admin Dashboard
            </h1>

            <AdminNavbar />

            <div className="container-fluid mt-4">

                <h2 className="text-center text-white fw-bold p-3 rounded-4 shadow mb-4"
                    style={{background:"linear-gradient(110deg,#6366f1,#9333ea,#c026d3)"}}>
                    Dashboard Overview
                </h2>

                <div className="row mt-4 g-4">

                    <div className="col-lg-3 col-md-6">
                        <div className="card text-center text-white border-0 rounded-4 shadow-lg py-4"
                            style={{background:"linear-gradient(135deg,#059669,#34d399)"}}>
                            <h3 className="fw-bold">Total Products</h3>
                            <h1 className="fw-bold">{productcount}</h1>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card text-center text-white border-0 rounded-4 shadow-lg py-4"
                            style={{background:"linear-gradient(135deg,#e11d48,#f472b6)"}}>
                            <h3 className="fw-bold">Total Categories</h3>
                            <h1 className="fw-bold">{categorycount}</h1>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card text-center text-white border-0 rounded-4 shadow-lg py-4"
                            style={{background:"linear-gradient(135deg,#d97706,#fbbf24)"}}>
                            <h3 className="fw-bold">Total Stock In</h3>
                            <h1 className="fw-bold">{stockincount}</h1>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6">
                        <div className="card text-center text-white border-0 rounded-4 shadow-lg py-4"
                            style={{background:"linear-gradient(135deg,#2563eb,#38bdf8)"}}>
                            <h3 className="fw-bold">Total Stock Out</h3>
                            <h1 className="fw-bold">{stockoutcount}</h1>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}