import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchProduct from './SearchProduct';

export default function ShowProducts() {
    let [products, setProducts] = useState([]);
    let [searchresult, setSearchResult] = useState(null);

    useEffect(() => {
        axios.get("http://localhost:8080/findallproduct")
        .then(response => setProducts(response.data))
        .catch(error => alert(error));
    }, []);

    return (
        <div className="container-fluid min-vh-100 py-3" style={{backgroundColor:"#f0f4ff"}}>

            <h2 className="text-center text-white bg-gradient p-3 rounded-4 shadow fw-bold mt-4 mb-4" style={{backgroundColor:"#6554c0"}}>
                Staff - Show Products
            </h2>

            <div className="container bg-white p-3 rounded-4 shadow mb-4 border border-2 border-info" style={{maxWidth:"1100px"}}>
                 
                <SearchProduct setSearchResult={setSearchResult} />
            </div>

            <div className="container-fluid mt-4">
                <div className="row justify-content-center">
                    {(searchresult == null ? products : searchresult).map(product => (
                        <div className="col-lg-4 col-md-6 mb-4 d-flex justify-content-center" key={product.productid}>
                            <div className="card h-100 rounded-4 shadow-lg overflow-hidden border-2 border-info" style={{width:"18rem",backgroundColor:"#ffffff"}}>
                                <img src={product.image} className="card-img-top bg-light p-2" alt={product.name} style={{height:"200px",objectFit:"contain"}} />
                                <div className="card-body text-center">
                                    <h5 className="card-title fw-bold" style={{color:"#6554c0"}}>{product.productcode} {product.name}</h5>
                                    <hr className="border-2 border-info" />
                                    <p className="card-text text-secondary lh-lg mb-0">
                                        <strong className="text-dark">Product ID:</strong> {product.productid}<br />
                                        <strong className="text-dark">Quantity:</strong> {product.quantity}<br />
                                        <strong className="text-dark">Price:</strong> ₹{product.price}<br />
                                        <strong className="text-dark">Min Stock:</strong> {product.minstocklevel}<br />
                                        <strong className="text-dark">Brand:</strong> {product.brand}<br />
                                        <strong className="text-dark">Description:</strong> {product.description}<br />
                                        <strong className="text-dark">Category ID:</strong> {product.category?.categoryid}
                                    </p>
                                    <span className="badge bg-success bg-gradient mt-3 px-3 py-2">Available Stock: {product.quantity}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {searchresult != null && searchresult.length == 0 && <h4 className="text-center text-danger bg-white p-3 rounded-3 shadow">No Product Found!</h4>}
                {products.length == 0 && searchresult == null && <div className="alert alert-info text-center">No Products Available!</div>}
            </div>
        </div>
    );
}