import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ViewStaff() {

    let [stafflist, setStafflist] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8080/findallstaff")
        .then(res => setStafflist(res.data))
        .catch(err => console.log(err));
    }, []);

    return (
        <div className="container-fluid mt-4">
            <div className="card shadow mx-auto" style={{width:"95%"}}>

                <div className="card-header bg-success text-white text-center">
                    <h4>View Staff Details</h4>
                </div>

                <div className="card-body">

                    <h5 className="text-center mb-3">
                        Total Staff: {stafflist.length}
                    </h5>

                    <div className="table-responsive">
                        <table className="table table-bordered table-striped text-center align-middle">

                            <thead className="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>Profile</th>
                                    <th>First Name</th>
                                    <th>Last Name</th>
                                    <th>Gender</th>
                                    <th>Email</th>
                                    <th>Contact</th>
                                    <th>Aadhar</th>
                                    <th>PAN</th>
                                    <th>Address</th>
                                </tr>
                            </thead>

                            <tbody>
                                {stafflist.map(s => (
                                    <tr key={s.staffid}>
                                        <td>{s.staffid}</td>

                                        <td>
                                            <img
                                                src={s.profile}
                                                width="70"
                                                height="70"
                                                style={{objectFit:"cover",borderRadius:"8px"}}
                                                alt="Profile"
                                                onError={e => e.target.style.display="none"}
                                            />
                                        </td>

                                        <td>{s.firstname}</td>
                                        <td>{s.lastname}</td>
                                        <td>{s.gender}</td>
                                        <td>{s.email}</td>
                                        <td>{s.contactno}</td>
                                        <td>{s.adharno}</td>
                                        <td>{s.panno}</td>
                                        <td>{s.address}</td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}