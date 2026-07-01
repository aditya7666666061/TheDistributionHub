import { Routes, Route } from "react-router-dom";
import MainLayout from "./Components/MainLayout.jsx";
import Home from "./Pages/home/Index.jsx";
import About from "./Pages/about/Index.jsx";
import Product from "./Pages/products/Index.jsx";
import Contact from "./Pages/contact/Index.jsx";
import { AppProvider } from "./context/AppContext.jsx";
import ProductDetail from "./Components/ProductDetail.jsx";
import WishList from "./pages/WishList";
import Cart from "./Pages/cart/Index.jsx";

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          
          {/* Catalog Listing Pages */}
          <Route path="products" element={<Product />} />
          <Route path="products/category/:category" element={<Product />} />
          
          {/* Dedicated Explicit Detail Page - No more parameter clashing! */}
          <Route path="products/:id" element={<ProductDetail />} />
          
          <Route path="contact" element={<Contact />} />
          <Route path="wishlist" element={<WishList />} />
          <Route path="cart" element={<Cart />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}

export default App;