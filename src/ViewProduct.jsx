import React, { useState, useEffect } from 'react'
import axios from 'axios'
import SearchProduct from './SearchProduct';

export default function ViewProduct() {
    let [products, setProducts] = useState([]);
    let [reload, setReload] = useState(false);
    let [showmodal, setShowModal] = useState(false);
    let [name, setName] = useState("");
    let [price, setPrice] = useState("");
    let [quantity, setQuantity] = useState("");
    let [description, setDescription] = useState("");
    let [minstocklevel, setMinStockLevel] = useState("");
    let [brand, setBrand] = useState("");
    let [image, setImage] = useState("");
    let [productid, setProductId] = useState("");

    let [searchresult, setSearchResult] = useState([]);

        let handleimage = (e) => {
        let file = e.target.files[0]
        console.log(file.name);
        let filepath= `./image/${file.name}`;
        console.log(filepath);
        setImage(filepath);
    }

    let deleteproduct = (productid) => {
        if (window.confirm("Do you want to delete product permanently?")) {
            axios.delete(`http://localhost:8080/deleteproduct?productid=${productid}`)
                .then(response => { alert(response.data); setReload(!reload); })
                .catch(error => alert(error));
        }
    }

    useEffect(() => {
        axios.get("http://localhost:8080/findallproduct")
            .then(response => setProducts(response.data))
            .catch(error => console.error(error));
    }, [reload]);

    let readytoupdate = (product) => {
        setShowModal(true);
        setProductId(product.productid);
        setName(product.name);
        setPrice(product.price);
        setQuantity(product.quantity);
        setDescription(product.description);
        setMinStockLevel(product.minstocklevel);
        setBrand(product.brand);
        setImage(product.image);
    }

    let updateProduct = (e) => {
        e.preventDefault();
        let newprod = { productid, name, price, quantity, description, minstocklevel, brand, image };
        axios.patch(`http://localhost:8080/updateproduct?productid=${productid}`, newprod)
            .then((response) => {
                alert(response.data);
                setShowModal(false);
                setReload(!reload);
            })
            .catch(error => {alert(error);});
    }
    return (
        <div>
            <SearchProduct setSearchResult={setSearchResult}></SearchProduct>
            <div className="container mt-4 mb-4">
                <div className="row">
                    {(searchresult.length > 0 ? searchresult : products)
                    .map(product => (
                        <div className="col-md-4 mb-4" key={product.productid}>
                            <div className="card shadow" style={{ width: "18rem" }}>
                                <img src={product.image} className="card-img-top" alt={product.name} style={{ height: "200px" }} />
                                <div className="card-body">
                                    <h5 className="card-title">{product.productcode} {product.name}</h5>
                                    <p className="card-text">
                                        <strong>Product ID:</strong> {product.productid}<br />
                                        <strong>Qty:</strong> {product.quantity}<br />
                                        <strong>Price:</strong> {product.price}<br />
                                        <strong>Min Stock:</strong> {product.minstocklevel}<br />
                                        <strong>Brand:</strong> {product.brand}<br />
                                        <strong>Description:</strong> {product.description}<br />
                                        <strong>Category ID:</strong> {product.category.categoryid}<br />
                                    </p>
                                    <div className="d-flex gap-3">
                                        <button className="btn btn-outline-danger" onClick={() => deleteproduct(product.productid)}>Delete</button>
                                        <button className="btn btn-outline-info" onClick={() => readytoupdate(product)}>Update</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {showmodal && (
                <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Product Update Form</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <form onSubmit={updateProduct}>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Product ID</label>
                                            <input type="number" className="form-control" value={productid}  />
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Product Name</label>
                                            <input type="text" className="form-control" value={name} onChange={e => setName(e.target.value)}  />
                                        </div>
                                        
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Price</label>
                                            <input type="number" className="form-control" value={price} onChange={e => setPrice(e.target.value)}/>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Quantity</label>
                                            <input type="number" className="form-control" value={quantity} onChange={e => setQuantity(e.target.value)}/>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Brand</label>
                                            <input type="text" className="form-control" value={brand} onChange={e => setBrand(e.target.value)}/>
                                        </div>
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Minimum Stock Level</label>
                                            <input type="number" className="form-control" value={minstocklevel} onChange={e => setMinStockLevel(e.target.value)} />
                                        </div>
                                        
                                        <div className="col-md-6 mb-3">
                                        <label className="form-label">Product Image</label>
                                        <input type="file" className="form-control" name="image" accept="image/*" onChange={handleimage} />
                                        </div>

                                        <div className="col-md-12 mb-3">
                                            <label className="form-label">Image preview</label>
                                            <img src={image} style={{ "height": "250px", "width": "250px" }} />
                                        </div>

                                        <div className="col-md-12 mb-3">
                                            <label className="form-label">Description</label>
                                            <textarea className="form-control" value={description} onChange={e => setDescription(e.target.value)} rows="3"></textarea>
                                        </div>
                                    </div>
                                    <div className="text-center mt-3">
                                        <button type="submit" className="btn btn-primary px-4">Update Product</button>
                                        <button type="button" className="btn btn-secondary ms-2 px-4" onClick={() => setShowModal(false)}>Cancel</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}