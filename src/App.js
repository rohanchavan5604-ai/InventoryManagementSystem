import './App.css';
import './navbar.css';
import AddProduct from './AddProduct';
import ViewProduct from './ViewProduct';
import CategoryManagement from './CategoryManagement';
import StockTransaction from './StockTransaction';
import ViewTransactionHistory from './ViewTransactionHistory';
import { BrowserRouter, Routes , Route } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';
import StaffDashboard from './StaffDashboard';
import ShowProducts from './ShowProducts';
import AddStaff from './AddStaff';
import ViewStaff from './ViewStaff';
import RegisterUser from './RegisterUser';
import Login from './Login';


function App() {
  return (
    <div className="App">
       
    <BrowserRouter>

    <Routes>

      <Route path="/addproduct" element={<AddProduct/>}/>
      <Route path="/viewproduct" element={<ViewProduct/>}/> 
      <Route path="/categorymanagement" element={<CategoryManagement/>}/>
      <Route path="/stocktransaction" element={<StockTransaction/>}/>
      <Route path="/viewtransactionhistory" element={<ViewTransactionHistory/>}/>

      <Route path="/admindashboard" element={<AdminDashboard/>}/>
      <Route path="/showproducts" element={<ShowProducts/>} />
      <Route path="/staffdashboard" element={<StaffDashboard />} />
      <Route path="/addstaff" element={<AddStaff />} />
      <Route path="/viewstaff" element={<ViewStaff />} />
      <Route path="/register" element={<RegisterUser/>}/>
      <Route path="/login" element={<Login/>}/>
      

    </Routes>

    </BrowserRouter>

    </div>
  );
}

export default App;