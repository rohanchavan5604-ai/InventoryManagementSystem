import React, { useState } from 'react';
import axios from 'axios';

export default function AddStaff() {

let [s,setS] = useState({firstname:"",lastname:"",email:"",gender:"",contactno:"",adharno:"",panno:"",address:"",profile:""});
let [preview,setPreview] = useState("");

let change = e => setS({...s,[e.target.name]:e.target.value});

let image = e => {
    let file = e.target.files[0];
    if(file) {
        setS(prev => ({...prev,profile:`/staffprofile/${file.name}`}));
        setPreview(URL.createObjectURL(file));
    }
};

let clear = () => {
    setS({firstname:"",lastname:"",email:"",gender:"",contactno:"",adharno:"",panno:"",address:"",profile:""});
    setPreview("");
    document.getElementById("profile").value = "";
};

let submit = e => {
    e.preventDefault();

    axios.post("http://localhost:8080/addstaff",s)
    .then(res => {
        alert(res.data);
        clear();
    })
    .catch(error => {
        console.log(error);
        alert("Staff Not Added!");
    });
};

return (
<div className="container mt-4">
    <div className="card shadow">
        <div className="card-header bg-primary text-white text-center">
            <h3>Add Staff</h3>
        </div>

        <div className="card-body">
            <form onSubmit={submit}>
                <div className="row">

                    {["firstname","lastname","email","contactno","adharno","panno"].map(v =>
                    <div className="col-md-6 mb-3" key={v}>
                        <label>{v.toUpperCase()}</label>
                        <input className="form-control" type={v==="email"?"email":"text"} name={v} value={s[v]} onChange={change} required/>
                    </div>
                    )}

                    <div className="col-md-6 mb-3">
                        <label>GENDER</label>
                        <select className="form-control" name="gender" value={s.gender} onChange={change} required>
                            <option value="">Select Gender</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="col-md-6 mb-3">
                        <label>Profile</label>
                        <input type="file" id="profile" className="form-control" accept="image/*" onChange={image} required/>
                    </div>

                    <div className="col-md-12 text-center mb-3">
                        {preview && <img src={preview} width="150" height="150" style={{objectFit:"cover",borderRadius:"10px"}} alt="Profile"/>}
                    </div>

                    <div className="col-md-12 mb-3">
                        <label>Address</label>
                        <textarea className="form-control" name="address" value={s.address} onChange={change} required/>
                    </div>

                </div>

                <div className="text-center">
                    <button type="submit" className="btn btn-success me-2">Add Staff</button>
                    <button type="button" className="btn btn-secondary" onClick={clear}>Clear</button>
                </div>
            </form>
        </div>
    </div>
</div>
);
}