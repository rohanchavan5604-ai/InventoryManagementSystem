import React, { useState } from 'react';
import axios from 'axios';

export default function RegisterUser() {
let [u,setU] = useState({firstname:"",lastname:"",email:"",contactno:"",username:"",password:"",confirmpassword:"",staffid:""});

let change = e => setU({...u,[e.target.name]:e.target.value});

let submit = e => {
e.preventDefault();
if(u.password !== u.confirmpassword) {
alert("Password and Confirm Password not match");
return;
}
axios.post("http://localhost:8080/register",u)
.then(res => {
alert(res.data);
setU({firstname:"",lastname:"",email:"",contactno:"",username:"",password:"",confirmpassword:"",staffid:""});
})
.catch(err => {console.log(err); alert("Registration Failed");});
};

return (
<div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light py-4">
<div className="card shadow-lg border-0 rounded-4" style={{width:"75%"}}>
<div className="card-header bg-primary text-white text-center p-3">
<h3>Staff Registration</h3>
</div>
<div className="card-body p-4">
<form onSubmit={submit}>
<div className="row">
{["firstname","lastname","email","contactno","username","staffid","password","confirmpassword"].map(v =>
<div className="col-md-6 mb-3" key={v}>
<label className="form-label fw-semibold">{v.toUpperCase()}</label>
<input className="form-control" type={v==="password" || v==="confirmpassword" ? "password" : "text"} placeholder={"Enter "+v} name={v} value={u[v]} onChange={change} required/>
</div>
)}
</div>
<div className="text-center mt-2">
<button className="btn btn-success px-5">Register</button>
</div>
</form>
</div>
<div className="card-footer text-center text-muted">Inventory Management System</div>
</div>
</div>
);
}