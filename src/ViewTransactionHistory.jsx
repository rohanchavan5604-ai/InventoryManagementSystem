import React,{useState,useEffect} from 'react'
import axios from 'axios'

export default function ViewTransactionHistory() {

    let [transactions,settransactions] = useState([]);
    let [productid,setproductid] = useState("");

    let showall = () => {
        axios.get("http://localhost:8080/findalltransaction")
        .then(res=>settransactions(res.data))
        .catch(err=>alert(err.message));
    }

    useEffect(()=>{
        showall();
    },[]);

    let searchtransaction = () => {
        if(productid === ""){
            alert("Please enter product id");
            return;
        }

        axios.get("http://localhost:8080/findtransactionbyproductid",{
            params:{productid:productid}
        })
        .then(res=>settransactions(res.data))
        .catch(err=>alert(err.message));
    }

    return (
        <div className="container mb-4">
            <h1 className="text-center text-primary">Transaction History</h1>

            Enter Product ID:
            <input type="number" className="form-control"
            value={productid}
            onChange={e=>setproductid(e.target.value)}/>

            <div className="text-center mt-2">
                <button className="btn btn-primary me-2" onClick={searchtransaction}>Search</button>
                <button className="btn btn-success" onClick={()=>{
                    setproductid("");
                    showall();
                }}>Show All</button>
            </div>

            <table className="table table-bordered table-striped mt-4">
                <thead className="table-dark">
                    <tr>
                        <th>Transaction ID</th>
                        <th>Product ID</th>
                        <th>Product Name</th>
                        <th>Transaction Type</th>
                        <th>Quantity</th>
                        <th>Remark</th>
                        <th>Transaction Date</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.length > 0 ? transactions.map(trans=>
                        <tr key={trans.transationid}>
                            <td>{trans.transationid}</td>
                            <td>{trans.product?.productid}</td>
                            <td>{trans.product?.name}</td>
                            <td>{trans.transationtype}</td>
                            <td>{trans.quantity}</td>
                            <td>{trans.remark}</td>
                            <td>{trans.transationdate}</td>
                        </tr>
                    ):(
                        <tr>
                            <td colSpan="7" className="text-center">No Transaction Found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}