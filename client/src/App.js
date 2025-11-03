import "./App.css";
// import Layout from "./components/Layout/Layout";
import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Greet from "./pages/Greet";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Policy from "./pages/Policy";
import Pagenotfound from "./pages/Pagenotfound";
import Regsiter from "./pages/Auth/Regsiter";
import Login from "./pages/Auth/Login";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Dashboard from "./pages/user/Dashboard";
import PrivateRoute from "./components/Routes/Private";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import AdminRoute from "./components/Routes/AdminRoute";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import CreateCategory from "./pages/Admin/CreateCategory";
import CreateProduct from "./pages/Admin/CreateProduct";
import Users from "./pages/Admin/Users";
import Profile from "./pages/user/Profile";
import Order from "./pages/user/Order";
import Product from "./pages/Admin/Product";
import UpdateProduct from "./pages/Admin/UpdateProduct";
import Search from "./pages/Search";
import ProductDetails from "./pages/ProductDetails";
import Categories from "./pages/Categories";
import CategoryProduct from "./pages/CategoryProduct";
import CartPage from "./pages/CartPage";
import AdminOrders from "./pages/Admin/AdminOrders";
import CreatePoster from "./pages/Admin/CreatePoster";

function App() {
  return (
    <>
      <Routes>
        <Route path="/products" element={<Homepage />} />
        <Route path="/" element={<Greet />} />
        <Route path="/categories" element={<Categories/>} />
        <Route path="/cart" element={<CartPage/>} />
        <Route path="/product/:slug" element={<ProductDetails />} />
        <Route path="/category/:slug" element={<CategoryProduct />} />
        <Route path="/about" element={<About />} />
        <Route path="/search" element={<Search />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/forgot-password" element={<ForgotPassword/>} />
        <Route path="/dashboard" element={<PrivateRoute/>}>
        <Route path="user"  element={<Dashboard />} />
        <Route path="user/profile" element={<Profile/>} />
        <Route path="user/orders" element={<Order/>} />
        </Route>

        <Route path="/dashboard" element={<AdminRoute/>}>
        <Route path="admin"  element={<AdminDashboard />} />
        <Route path="admin/create-category" element={<CreateCategory/>}/>
        <Route path="admin/create-product" element={<CreateProduct/>}/>
        <Route path="admin/create-poster" element={<CreatePoster/>}/>
        <Route path="admin/product/:slug" element={<UpdateProduct/>}/>
        <Route path="admin/products" element={<Product/>}/>
        <Route path="admin/users" element={<Users/>}/>
        <Route path="admin/orders" element={<AdminOrders/>}/>
        
        </Route>
       
        <Route path="/policy" element={<Policy />} />
        <Route path="/register" element={<Regsiter/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="*" element={<Pagenotfound />} />
      </Routes>
      <ToastContainer/>
    </>
  );
}

export default App;
