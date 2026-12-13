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
      <Route path="/staffdashboard" element={<StaffDashboard />} />
      

    </Routes>

    </BrowserRouter>

    </div>
  );
}

export default App;