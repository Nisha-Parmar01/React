import { Routes, Route } from "react-router-dom";
import "./App.css";  
import MainLayout from "./Layout/MainLayout";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Products from "./Pages/Products/Products";
import AddProduct from "./Pages/Add Product/AddProduct";
import EditProduct from "./Pages/Editproduct/EditProduct";
import Categorypage from "./Pages/Categorypage/Categorypage";
// import Shop from "./pages/Shop";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="home" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="Categorypage" element={<Categorypage />} />
        <Route path="products" element={<Products />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        {/* <Route path="shop" element={<Shop />} />  */}
      </Route>
    </Routes>
  );
}

export default App;