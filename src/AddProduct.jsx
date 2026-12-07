import React from "react";
import {useState,useEffect} from "react";
import axios from "axios";

function AddProduct() {
    let [name, setName] = useState("");
    let [price, setPrice] = useState("");
    let [productcode, setProductCode] = useState("");
    let [quantity, setQuantity] = useState("");
    let [description, setDescription] = useState("");
    let [minstocklevel, setMinStockLevel] = useState("");
    let [brand, setBrand] = useState("");
    let [image, setImage] = useState("");

    let [categories, setCategories] = useState([]);
    let [categoryid, setCategoryId] = useState(0); 

    useEffect(() => {
        axios.get("http://localhost:8080/findallcategories")
            .then(response => {console.log(response.data);
            setCategories(response.data)})
            .catch(error => console.error(error));
    }, []);

    let handleimage = (e) => {
        let file = e.target.files[0]
        console.log(file.name);
        let filepath= `./image/${file.name}`;
        console.log(filepath);
        setImage(filepath);
    }
    
    let addprod = (e) => {
        e.preventDefault();
        let product={name, price, productcode, quantity, description, minstocklevel, brand, image,category:{"categoryid":categoryid}};
        axios.post("http://localhost:8080/addproduct", product)
        .then((response) =>  {alert(response.data);})
        .catch((error) => {console.error(error);});
    }
  return (
    <div className="container mt-4 mb-4">

      <div className="card shadow p-4">

        <h3 className="text-center text-primary mb-4">
          Add New Product
        </h3>

        <form onSubmit={addprod}>

          <div className="row">

            {/* Product Name */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Product Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                placeholder="Enter product name"
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Product Code */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Product Code</label>
              <input
                type="number"
                className="form-control"
                name="productcode"
                placeholder="Enter product code"
                onChange={(e) => setProductCode(e.target.value)}
              />
            </div>

            {/* Price */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Price</label>
              <input
                type="number"
                className="form-control"
                name="price"
                placeholder="Enter price"
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            {/* Quantity */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Quantity</label>
              <input
                type="number"
                className="form-control"
                name="quantity"
                placeholder="Enter quantity"
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            {/* Brand */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Brand</label>
              <input
                type="text"
                className="form-control"
                name="brand"
                placeholder="Enter brand name"
                onChange={(e) => setBrand(e.target.value)}
              />
            </div>

            {/* Minimum Stock Level */}
            <div className="col-md-6 mb-3">
              <label className="form-label">
                Minimum Stock Level
              </label>
              <input
                type="number"
                className="form-control"
                name="minstocklevel"
                placeholder="Enter minimum stock level"
                onChange={(e) => setMinStockLevel(e.target.value)}
              />
            </div>

            {/* Product Image */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Product Image</label>
              <input
                type="file"
                className="form-control"
                name="image"
                accept="image/*"
                 onChange={handleimage}
              />
            </div>

            {/* Description */}
            <div className="col-md-12 mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                name="description"
                placeholder="Enter product description"
                rows="3"
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            {/* Category */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Category</label>
              <select onChange={(e) => setCategoryId(e.target.value)}>
                <option value="">Select Category</option>{
                  categories.map((c) => (
                    <>
                    <option value={c.categoryid}>{c.categoryid}  {c.name} </option>
                    </>
                  ))
                }
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="text-center mt-3">

            <button
              type="submit"
              className="btn btn-primary px-4"
            >
              Add Product
            </button>

            <button
              type="reset"
              className="btn btn-secondary ms-2 px-4"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddProduct;