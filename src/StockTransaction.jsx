import React, {useState,useEffect} from 'react'
import axios from 'axios'

export default function StockTransaction() {

    let [productid,setproductid] = useState("");
    let [quantity,setquantity] = useState("");
    let [remark,setremark] = useState("");
    let [transactiontype,settransactiontype] = useState("");
    let [products,setproducts] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:8080/findallproduct")
        .then(response=>setproducts(response.data))
        .catch(error=>alert(error.message))
    },[])

    let performtransaction = (e) => {
        e.preventDefault();

        let url = transactiontype == "stockin" ?
        "http://localhost:8080/stockin" :
        "http://localhost:8080/stockout";

        axios.post(url,null,{
            params:{productid,quantity,remark}
        })
        .then(response=>{
            alert(response.data);
            setproductid("");
            setquantity("");
            setremark("");
            settransactiontype("");
        })
        .catch(error=>alert(error.response?.data || error.message));
    }

    return (
        <div className="container mb-4">
            <h1 className="text-center text-primary">Stock Management</h1>

            <form onSubmit={performtransaction}>
                Select quantity:
                <select className="form-control" value={quantity} onChange={e=>setquantity(e.target.value)} required>
                    <option value="">Select qty</option>
                    {[5,10,15,20].map(q=><option key={q} value={q}>{q}</option>)}
                </select>

                Select transaction type:
                <select className="form-control" value={transactiontype} onChange={e=>settransactiontype(e.target.value)} required>
                    <option value="">Select transaction type</option>
                    <option value="stockin">Stock In</option>
                    <option value="stockout">Stock Out</option>
                </select>

                Enter remark:
                <textarea className="form-control" value={remark} onChange={e=>setremark(e.target.value)} required/>

                Enter product id:
                <select className="form-control" value={productid} onChange={e=>setproductid(e.target.value)} required>
                    <option value="">Select product id</option>
                    {products.map(p=><option key={p.productid} value={p.productid}>{p.productid} {p.name}</option>)}
                </select>

                <button type="submit" className="btn btn-success mt-3">Perform Transaction</button>
            </form>
        </div>
    )
}