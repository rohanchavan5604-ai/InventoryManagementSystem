import './App.css';
import AddProduct from './AddProduct';
import ViewProduct from './ViewProduct';
import CategoryManagement from './CategoryManagement';

function App() {
  return (
    <div className="App">
       
       <AddProduct></AddProduct>
       <ViewProduct></ViewProduct>
       <CategoryManagement></CategoryManagement>

    </div>
  );
}

export default App;