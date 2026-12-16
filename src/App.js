import './App.css';
import './navbar.css';
import AddProduct from './AddProduct';
import ViewProduct from './ViewProduct';
import CategoryManagement from './CategoryManagement';
import StockTransaction from './StockTransaction';
import ViewTransactionHistory from './ViewTransactionHistory';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';
import StaffDashboard from './StaffDashboard';
import ShowProducts from './ShowProducts';
import AddStaff from './AddStaff';
import ViewStaff from './ViewStaff';
import RegisterUser from './RegisterUser';
import Login from './Login';

import Home from './Home';
import Aboutus from './Aboutus';
import Contactus from './Contactus';
import Services from './Services';
import ProtectedRoute from './ProtectedRoute';
import { useState } from 'react';
import AdminNavbar from './AdminNavbar';
import StaffNavbar from './StaffNavbar';

function App() {
    let [isloggedin,setisloggedin]=useState(JSON.parse(localStorage.getItem("isloggedin")))
    return (
        <div className="App">
            <BrowserRouter>

            <ApplicationContext isloggedin={isloggedin} setisloggedin={setisloggedin}></ApplicationContext>

                <Routes>

                    <Route path="/" element={<Home />} />
                    <Route path="/aboutus" element={<Aboutus />} />
                    <Route path="/contactus" element={<Contactus />} />
                    <Route path="/services" element={<Services />} />

                    <Route path="/login" element={<Login setisloggedin={setisloggedin} />} />
                    <Route path="/register" element={<RegisterUser />} />

                    <Route path="/addproduct" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />

                    <Route path="/viewproduct" element={<ProtectedRoute><ViewProduct /></ProtectedRoute>} />

                    <Route path="/categorymanagement" element={<ProtectedRoute><CategoryManagement /></ProtectedRoute>} />

                    <Route path="/stocktransaction" element={<ProtectedRoute><StockTransaction /></ProtectedRoute>} />

                    <Route path="/viewtransactionhistory" element={<ProtectedRoute><ViewTransactionHistory /></ProtectedRoute>} />

                    <Route path="/admindashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />

                    <Route path="/showproducts" element={<ProtectedRoute><ShowProducts /></ProtectedRoute>} />

                    <Route path="/staffdashboard" element={<ProtectedRoute><StaffDashboard /></ProtectedRoute>} />

                    <Route path="/addstaff" element={<ProtectedRoute><AddStaff /></ProtectedRoute>} />

                    <Route path="/viewstaff" element={<ProtectedRoute><ViewStaff /></ProtectedRoute>} />

                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;

function ApplicationContext(props){

let user = JSON.parse(localStorage.getItem("userinfo"))

    return(
        <div>
             {
                props.isloggedin && (user?.role.toLowerCase()=="admin"?<AdminNavbar setisloggedin={props.setisloggedin}/>:<StaffNavbar setisloggedin={props.setisloggedin}/>)
             }
        </div>
    )

}