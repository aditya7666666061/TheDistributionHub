import { Routes, Route } from "react-router-dom";
import MainLayout from "./Components/MainLayout.jsx";
import Home from "./Pages/home/Index.jsx";
import About from "./Pages/about/Index.jsx";
import Product from "./Pages/products/Index.jsx";
import Contact from "./Pages/contact/Index.jsx";
import Wishlist from "./Pages/wishlist/Index.jsx";
import Cart from "./Pages/cart/Index.jsx";

function App() {
  return (
    <Routes className="h-full w-full max-w-7xl mx-auto" >
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products/:category?" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>
  );
}

export default App;