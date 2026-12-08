import './App.css';
import AddProduct from './AddProduct';
import ViewProduct from './ViewProduct';
import CategoryManagement from './CategoryManagement';
import StockTransaction from './StockTransaction';
import ViewTransactionHistory from './ViewTransactionHistory';

function App() {
  return (
    <div className="App">
       
       <AddProduct></AddProduct>
       <ViewProduct></ViewProduct>
       <CategoryManagement></CategoryManagement>
       <StockTransaction></StockTransaction>
       <ViewTransactionHistory></ViewTransactionHistory>

    </div>
  );
}

export default App;