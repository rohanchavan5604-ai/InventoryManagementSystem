import React, { useState } from 'react'
import axios from 'axios'

export default function SearchProduct() {

    let [searchby, setSearchBy] = useState("");
    let [keyword, setKeyword] = useState("");
    let [products, setProducts] = useState([]);

    let searchproduct = () => {

        let url = "";

        if (searchby  == "name") {
            url = `http://localhost:8080/findbyname?name=${keyword}`;
        }
        else if (searchby == "brand") {
            url = `http://localhost:8080/findbybrand?brand=${keyword}`;
        }
        else if (searchby == "productcode") {
            let producode = Number(keyword);
            url = `http://localhost:8080/findbyproductcode?productcode=${producode}`;
        }
        else if (searchby =="categoryid") {
            let categoryid = Number(keyword);
            url = `http://localhost:8080/findbycategoryid?categoryid=${categoryid}`;
        }
        else if (searchby == "outofstock") {
            url = "http://localhost:8080/findoutofstock";
        }
        else if (searchby == "lowstock") {
            url = "http://localhost:8080/findlowstock";
        }
        else if (searchby == "availablestock") {
            url = "http://localhost:8080/findavailablestock";
        }


        axios.get(url)
        .then(response =>{
            if(Array.isArray(response.data)){
                if(response.data.length==0){
                    alert(`No Search Result Found for ${keyword}`);
                }
                else{
                    //
                }
            }else{
                let arr= Object.keys(response.data)
                if(arr.length==0){
                    alert(`No Search Result Found for ${keyword}`);
                }
                else{
                    //
                }
            }
        })


    //     axios.get(url)
    //         .then(response => {
    //             if (Array.isArray(response.data)) {
    //                 setProducts(response.data);
    //             }
    //             else if (response.data != null) {
    //                 setProducts([response.data]);
    //             }
    //             else {
    //                 setProducts([]);
    //             }
    //         })
    //         .catch(error => alert(error));
    // }
    }
    return (
        <div>
            <div className="container mt-4">

                <h3>Search Product</h3>

                <div className="row">

                    <div className="col-md-4 mb-3">
                        <select className="form-select"
                            value={searchby}
                            onChange={e => {
                                setSearchBy(e.target.value);
                                setKeyword("");
                                setProducts([]);
                            }}>

                            <option value="">Select Search Option</option>
                            <option value="name">Search By Name</option>
                            <option value="brand">Search By Brand</option>
                            <option value="productcode">Search By Product Code</option>
                            <option value="categoryid">Search By Category ID</option>
                            <option value="outofstock">Out Of Stock</option>
                            <option value="lowstock">Low Stock</option>
                            <option value="availablestock">Available Stock</option>

                        </select>
                    </div>

                    {searchby !== "" && (
                        <>
                            <div className="col-md-4 mb-3">
                                <input type="text"
                                    className="form-control"
                                    placeholder="Enter keyword"
                                    value={keyword}
                                    onChange={e => setKeyword(e.target.value)} />
                            </div>

                            <div className="col-md-4 mb-3">
                                <button className="btn btn-primary"
                                    onClick={searchproduct}>
                                    Search
                                </button>
                            </div>
                        </>
                    )}

                </div>

                <div className="row">

                    {products.map(product => (

                        <div className="col-md-4 mb-4" key={product.productid}>

                            <div className="card shadow" style={{ width: "18rem" }}>

                                <img src={product.image}
                                    className="card-img-top"
                                    alt={product.name}
                                    style={{ height: "200px" }} />

                                <div className="card-body">

                                    <h5 className="card-title">
                                        {product.productcode} {product.name}
                                    </h5>

                                    <p className="card-text">
                                        <strong>Product ID:</strong> {product.productid}<br />
                                        <strong>Qty:</strong> {product.quantity}<br />
                                        <strong>Price:</strong> {product.price}<br />
                                        <strong>Min Stock:</strong> {product.minstocklevel}<br />
                                        <strong>Brand:</strong> {product.brand}<br />
                                        <strong>Description:</strong> {product.description}<br />
                                        <strong>Category ID:</strong> {product.categoryid}
                                    </p>

                                </div>
                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </div>
    )
}