import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  IoCartOutline, IoHeartOutline, IoHeart, IoAddOutline, IoRemoveOutline, 
  IoArrowBackOutline, IoCubeOutline, IoBusinessOutline, IoEyeOutline,
  IoChevronBackOutline, IoChevronForwardOutline 
} from "react-icons/io5";
import { useApp } from "../context/AppContext";
import productdata from "../data/products.json";

export default function ProductDetail() {
  const { id } = useParams();
  const { wishlist, toggleWishlist, addToCart, updateQuantity, cart } = useApp();
  
  const productsList = Array.isArray(productdata) ? productdata : [];
  const product = productsList.find((p) => (p.id?.toString() || p.name) === id);

  const [quantity, setQuantity] = useState(20);
  const [activeImage, setActiveImage] = useState("");
  const [activeTab, setActiveTab] = useState("description");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  useEffect(() => {
    if (product) {
      setQuantity(product.inventory?.minimumOrderQuantity || 20);
      setActiveImage(product.images?.[0] || "/product_Not_Upload.webp");
      setCurrentPage(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <h2 className="text-2xl font-bold text-slate-800">Product Not Found</h2>
        <p className="text-slate-500">The product you are looking for might have been removed or is temporarily unavailable.</p>
        <Link to="/products" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition">
          <IoArrowBackOutline /> Back to Products
        </Link>
      </div>
    );
  }

  const productId = product.id || product.name;
  const isSaved = wishlist.some((item) => (item.id || item.name) === productId);
  const isAvailable = (product.inventory?.stock ?? 0) > 0;
  const minOrderQty = product.inventory?.minimumOrderQuantity || 20;
  const currencySymbol = product.pricing?.currency === "INR" ? "₹" : "$";

  const relatedProducts = productsList.filter(
    (p) => p.category === product.category && (p.id || p.name) !== productId
  ).slice(0, 12);

  const totalPages = Math.ceil(relatedProducts.length / itemsPerPage);
  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentRelatedProducts = relatedProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const handleQuantityChange = (amount) => {
    setQuantity((prev) => Math.max(minOrderQty, prev + amount));
  };

  const handleAddToCartClick = () => {
    if (!isAvailable) return;
    
    const existingCartItem = cart.find((item) => (item.id || item.name) === productId);
    
    if (existingCartItem) {
      updateQuantity(productId, existingCartItem.quantity + quantity);
    } else {
      addToCart({ ...product, quantity: quantity });
    }
    
    alert(`Successfully added ${quantity} units to your cart!`);
  };

  return (
    <main className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Link */}
        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition mb-8 group">
          <IoArrowBackOutline className="group-hover:-translate-x-1 transition duration-200" /> Back to Catalog
        </Link>

        {/* Main Grid Wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm">
          
          {/* Gallery Media Block */}
          <div className="flex flex-col gap-4">
            <div className="aspect-square w-full bg-slate-50 rounded-xl border border-slate-100 p-8 flex items-center justify-center relative overflow-hidden">
              <img
                src={activeImage || "/product_Not_Upload.webp"}
                alt={product.name}
                className="w-full h-full object-contain mix-blend-multiply"
                onError={(e) => { e.target.src = "/product_Not_Upload.webp"; }}
              />
              <button
                onClick={() => toggleWishlist(product)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white shadow-md hover:shadow-lg text-slate-500 transition border border-slate-100 z-10"
              >
                {isSaved ? <IoHeart className="text-xl text-red-500" /> : <IoHeartOutline className="text-xl hover:text-red-500" />}
              </button>
            </div>

            {/* Thumbnail Navigation Strip */}
            {product.images && product.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {product.images.map((imgUrl, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-20 h-20 rounded-lg p-2 bg-slate-50 border transition flex-shrink-0 flex items-center justify-center overflow-hidden ${
                      activeImage === imgUrl ? "border-blue-600 ring-2 ring-blue-100" : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <img src={imgUrl} alt={`${product.name} View ${index + 1}`} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details & Actions Content Block */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md">
                  {product.category}
                </span>
                {product.bestSeller && (
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 px-2.5 py-1 rounded-md">
                    Bestseller
                  </span>
                )}
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1">
                {product.name}
              </h1>
              <p className="text-sm font-medium text-slate-400 mb-4">SKU: {product.sku || "N/A"} | Brand: {product.brand}</p>
              
              <div className="flex items-baseline gap-3 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100 w-fit">
                <span className="text-3xl font-black text-slate-900">
                  {currencySymbol}{product.pricing?.wholesalePrice?.toFixed(2) || "0.00"}
                </span>
                {product.pricing?.mrp && (
                  <span className="text-xs font-semibold text-slate-400 line-through">
                    {currencySymbol}{product.pricing.mrp.toFixed(2)} MRP
                  </span>
                )}
                <span className={`text-xs font-bold ml-2 px-2.5 py-0.5 rounded-full ${isAvailable ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                  {isAvailable ? `${product.inventory?.stock} Units In Stock` : "Out of Stock"}
                </span>
              </div>

              <p className="text-slate-600 leading-relaxed mb-6 text-sm sm:text-base">
                {product.description?.long || product.description?.short || "No description provided."}
              </p>
            </div>

            {/* Ordering Options */}
            <div className="border-t border-slate-100 pt-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Order Quantity</label>
                  <div className="flex items-center border border-slate-200 bg-slate-50 rounded-lg h-12">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= minOrderQty || !isAvailable}
                      className="p-3 text-slate-500 hover:bg-slate-200 transition disabled:opacity-30 rounded-l-lg h-full flex items-center"
                    >
                      <IoRemoveOutline size={16} />
                    </button>
                    <span className="w-12 text-center text-base font-bold text-slate-800 select-none">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={!isAvailable || quantity >= (product.inventory?.stock ?? 0)}
                      className="p-3 text-slate-500 hover:bg-slate-200 transition disabled:opacity-30 rounded-r-lg h-full flex items-center"
                    >
                      <IoAddOutline size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex-grow w-full pt-2 sm:pt-0">
                  <span className="block text-xs font-semibold text-amber-600 mb-1">
                    * Minimum bulk tier threshold requirement: {minOrderQty} units
                  </span>
                  <button
                    onClick={handleAddToCartClick}
                    disabled={!isAvailable}
                    className="w-full h-12 flex items-center justify-center gap-2 px-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition shadow-md disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed disabled:shadow-none whitespace-nowrap"
                  >
                    <IoCartOutline size={20} /> Add Bulk Pack to Cart
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Specifications Tabs */}
        <div className="mt-12 bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm">
          <div className="flex border-b border-slate-100 gap-6 mb-6">
            <button
              onClick={() => setActiveTab("description")}
              className={`pb-3 text-sm font-bold tracking-wider uppercase border-b-2 transition ${activeTab === "description" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-3 text-sm font-bold tracking-wider uppercase border-b-2 transition ${activeTab === "shipping" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
            >
              Wholesale Logistics
            </button>
          </div>

          <div className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {activeTab === "description" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-3xl">
                <div className="flex justify-between py-2 border-b border-slate-100"><span className="font-medium text-slate-400">Brand Manufacturer</span> <span className="font-semibold text-slate-800">{product.brand}</span></div>
                <div className="flex justify-between py-2 border-b border-slate-100"><span className="font-medium text-slate-400">Carton Packing Ratio</span> <span className="font-semibold text-slate-800">{product.inventory?.cartonQuantity || "24"} Units / Case</span></div>
                <div className="flex justify-between py-2 border-b border-slate-100"><span className="font-medium text-slate-400">Fulfillment Hub Location</span> <span className="font-semibold text-slate-800">{product.inventory?.warehouse || "Central"} Warehouse</span></div>
                <div className="flex justify-between py-2 border-b border-slate-100"><span className="font-medium text-slate-400">Sub-Category Profile</span> <span className="font-semibold text-slate-800">{product.subCategory || "General"}</span></div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 max-w-2xl">
                <p className="flex items-center gap-2 text-slate-700 font-medium">
                  <IoCubeOutline className="text-blue-600" /> Standard Est. Delivery Timing: <span className="font-bold text-slate-900">{product.shipping?.delivery || "3-5 Days"}</span>
                </p>
                <p className="flex items-center gap-2 text-slate-700 font-medium">
                  <IoBusinessOutline className="text-blue-600" /> Freight Policy: <span className="font-bold text-green-700">{product.shipping?.freeShipping ? "Free Cargo Ground Delivery Included" : "FOB Logistics Freight Charge Appends at Check-Out"}</span>
                </p>
                <p className="text-xs text-slate-400 mt-2">
                  All trade supplies load securely onto verified standard pallets from our distribution network points. Transit metrics calculate route constraints dynamically.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-16">
          <h2 className="text-xl font-extrabold text-slate-900 mb-6">Related Products in {product.category}</h2>
          
          {relatedProducts.length === 0 ? (
            <div className="w-full bg-white rounded-xl border border-slate-100 p-8 text-center text-slate-400 text-sm">
              No other products found in this category.
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentRelatedProducts.map((item) => {
                  const rProductId = item.id || item.name;
                  const rIsSaved = wishlist.some((w) => (w.id || w.name) === rProductId);
                  const rIsAvailable = (item.inventory?.stock ?? 0) > 0;
                  const rCurrencySymbol = item.pricing?.currency === "INR" ? "₹" : "$";

                  return (
                    <div key={rProductId} className="group bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col relative">
                      
                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(item)}
                        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:shadow transition border border-slate-100"
                      >
                        {rIsSaved ? <IoHeart className="text-lg text-red-500" /> : <IoHeartOutline className="text-lg text-slate-500 hover:text-red-500" />}
                      </button>

                      {/* Card Image Block */}
                      <Link to={`/products/${rProductId}`} className="aspect-square bg-slate-50 overflow-hidden relative block p-4 flex items-center justify-center">
                        <img
                          src={item.images?.[0] || item.thumbnail || "/product_Not_Upload.webp"}
                          alt={item.name}
                          className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition duration-300"
                          onError={(e) => { e.target.src = "/product_Not_Upload.webp"; }}
                        />
                      </Link>

                      <div className="p-4 flex flex-col flex-grow border-t border-slate-50">
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50/60 px-2 py-0.5 rounded w-fit mb-2">
                          {item.category}
                        </span>
                        
                        <Link to={`/products/${rProductId}`} className="font-bold text-slate-800 text-sm line-clamp-2 min-h-[2.5rem] mb-2 hover:text-blue-600 transition">
                          {item.name}
                        </Link>

                        <div className="mt-auto flex items-center justify-between pt-2 border-t border-slate-50">
                          <span className="text-base font-black text-slate-900">
                            {rCurrencySymbol}{item.pricing?.wholesalePrice?.toFixed(2) || "0.00"}
                          </span>
                          
                          <div className="flex items-center gap-1.5">
                            <Link 
                              to={`/products/${rProductId}`} 
                              className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition"
                              title="View Details"
                            >
                              <IoEyeOutline size={16} />
                            </Link>
                            
                            <button
                              onClick={() => addToCart(item)}
                              disabled={!rIsAvailable}
                              className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition shadow-sm disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed disabled:shadow-none"
                            >
                              <IoCartOutline className="text-sm" /> Add
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* Related Products Pagination Controls */}
              {totalPages > 1 && (
                <nav className="flex justify-center items-center gap-2 mt-4">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50 transition disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <IoChevronBackOutline size={16} />
                  </button>

                  <div className="flex gap-1.5 font-medium">
                    {Array.from({ length: totalPages }, (_, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-8 h-8 flex items-center justify-center rounded-lg border text-xs transition ${
                            currentPage === pageNum
                              ? "bg-blue-600 border-blue-600 text-white shadow-sm font-bold"
                              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-slate-200 rounded-lg bg-white text-slate-600 hover:bg-slate-50 transition disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <IoChevronForwardOutline size={16} />
                  </button>
                </nav>
              )}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}