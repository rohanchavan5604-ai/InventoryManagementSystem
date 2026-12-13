import React, { useState } from 'react';
import axios from 'axios';

export default function Login() {
let [u,setU] = useState({username:"",password:""});
let change = e => setU({...u,[e.target.name]:e.target.value});
let submit = e => {
e.preventDefault();
axios.post("http://localhost:8080/login",u)
.then(res => {alert("Login Successfully"); console.log(res.data);})
.catch(err => {alert("Invalid Username or Password"); console.log(err);});
};

return (
<div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
<div className="card shadow-lg border-0 rounded-4" style={{width:"400px"}}>
<div className="card-header bg-primary text-white text-center p-3"><h3>Staff Login</h3></div>
<div className="card-body p-4">
<form onSubmit={submit}>
<label className="form-label fw-bold">Username</label>
<input className="form-control mb-3" placeholder="Enter Username" name="username" value={u.username} onChange={change} required/>
<label className="form-label fw-bold">Password</label>
<input type="password" className="form-control mb-4" placeholder="Enter Password" name="password" value={u.password} onChange={change} required/>
<button className="btn btn-primary w-100">Login</button>
</form>
</div>
<div className="card-footer text-center text-muted">Inventory Management System</div>
</div>
</div>
);
}