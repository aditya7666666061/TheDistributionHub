import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { IoCartOutline, IoHeartOutline, IoHeart, IoChevronBackOutline, IoChevronForwardOutline, IoEyeOutline } from "react-icons/io5";
import { useApp } from "../../context/AppContext";
import productdata from "../../data/products.json";

export default function Products() {
  const { category } = useParams();
  const { wishlist, toggleWishlist, addToCart } = useApp();
  const productsList = Array.isArray(productdata) ? productdata : [];

  const uniqueCategories = [
    ...new Set(productsList.map((product) => product.category)),
  ].filter(Boolean);

  // Safe normalization from the URL parameters directly during render
  const selectedCategory = category
    ? uniqueCategories.find((c) => c.toLowerCase() === category.toLowerCase()) || category
    : "";

  const maxProductPrice = productsList.reduce((max, product) => {
    const price = product.pricing?.wholesalePrice || 0;
    return price > max ? price : max;
  }, 100);

  // --- Core Filtering & Sorting Local UI State ---
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(maxProductPrice);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("");
  const [localCategory, setLocalCategory] = useState("");

  // --- Pagination State ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; 

  const handleResetFilters = () => {
    setSearchQuery("");
    setMaxPrice(maxProductPrice);
    setInStockOnly(false);
    setSortBy("");
    setLocalCategory("");
  };

  // --- Processing Pipeline ---
  const filteredAndSortedProducts = productsList
    .filter((product) => {
      const productPrice = product.pricing?.wholesalePrice || 0;

      const matchesSearch = searchQuery
        ? product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category?.toLowerCase().includes(searchQuery.toLowerCase())
        : true;

      // Filter by dynamic route parameter or local category selector state dropdown fallback
      const activeCategoryFilter = selectedCategory || localCategory;
      const matchesCategory = activeCategoryFilter
        ? product.category?.toLowerCase() === activeCategoryFilter.toLowerCase()
        : true;

      const matchesPrice = productPrice <= maxPrice;
      const isAvailable = (product.inventory?.stock ?? 0) > 0;
      const matchesStock = inStockOnly ? isAvailable : true;

      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    })
    .sort((a, b) => {
      const priceA = a.pricing?.wholesalePrice || 0;
      const priceB = b.pricing?.wholesalePrice || 0;

      if (sortBy === "price-low-high") return priceA - priceB;
      if (sortBy === "price-high-low") return priceB - priceA;
      if (sortBy === "name-az") return (a.name || "").localeCompare(b.name || "");
      return 0;
    });

  // Reset to Page 1 when search parameters or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, localCategory, maxPrice, inStockOnly, sortBy]);

  // --- Pagination Calculation Logic ---
  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = filteredAndSortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  return (
    <section className="text-gray-600 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Filters Sidebar */}
        <aside className="w-full md:w-1/4 bg-slate-100 rounded-xl shadow-sm h-fit sticky top-6 p-5 flex flex-col gap-5">
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-slate-800">Filter Products:</span>
            {(searchQuery || selectedCategory || localCategory || maxPrice !== maxProductPrice || inStockOnly || sortBy) && (
              <button onClick={handleResetFilters} className="text-xs font-bold text-blue-600 hover:underline">
                Clear All
              </button>
            )}
          </div>

          <div>
            <label htmlFor="search" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Search</label>
            <input
              type="text"
              id="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 text-slate-700 shadow-inner"
            />
          </div>

          <div>
            <label htmlFor="sort" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Sort By</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 text-slate-700 cursor-pointer"
            >
              <option value="">Default Listing</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="name-az">Name: A to Z</option>
            </select>
          </div>

          <div>
            <label htmlFor="category" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Category</label>
            <select
              id="category"
              value={selectedCategory || localCategory}  
              onChange={(e) => setLocalCategory(e.target.value)}
              disabled={!!category}
              className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 text-slate-700 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <option value="">{category ? selectedCategory : "All Categories"}</option>
              {!category && uniqueCategories.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="price" className="block text-xs font-bold uppercase tracking-wider text-slate-400">Max Price</label>
              <span className="text-sm font-extrabold text-blue-600">
                {productsList[0]?.pricing?.currency === "INR" ? "₹" : "$"}{maxPrice.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              id="price"
              min="0"
              max={Math.ceil(maxProductPrice)}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-slate-200">
            <input
              type="checkbox"
              id="stock"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <label htmlFor="stock" className="text-sm font-medium text-slate-700 cursor-pointer select-none">
              In Stock Only
            </label>
          </div>
        </aside>

        {/* Product Grid Area with Pagination Control */}
        <main className="w-full md:w-3/4 flex flex-col justify-between">
          {filteredAndSortedProducts.length === 0 ? (
            <div className="w-full bg-slate-50 min-h-[400px] rounded-xl border border-dashed border-slate-200 flex items-center justify-center p-6 text-slate-400 text-center flex-col gap-2">
              <p className="font-medium text-slate-500">No products match your filter criteria.</p>
              <button onClick={handleResetFilters} className="text-sm text-blue-600 font-bold hover:underline">
                Reset all filters
              </button>
            </div>
          ) : (
            <>
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((product) => {
                  const productId = product.id || product.name;
                  const isSaved = wishlist.some((item) => (item.id || item.name) === productId);
                  const isAvailable = (product.inventory?.stock ?? 0) > 0;
                  const currencySymbol = product.pricing?.currency === "INR" ? "₹" : "$";

                  return (
                    <div key={productId} className="group bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col relative">
                      
                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(product)}
                        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:shadow transition border border-slate-100"
                      >
                        {isSaved ? <IoHeart className="text-lg text-red-500" /> : <IoHeartOutline className="text-lg text-slate-500 hover:text-red-500" />}
                      </button>

                      {/* Card Thumbnail Box Link */}
                      <Link to={`/products/${productId}`} className="aspect-square bg-slate-50 overflow-hidden relative block p-4 flex items-center justify-center">
                        <img
                          src={product.images?.[0] || product.thumbnail || "/product_Not_Upload.webp"}
                          alt={product.name}
                          className="max-w-full max-h-full object-contain mix-blend-multiply group-hover:scale-105 transition duration-300"
                          onError={(e) => { e.target.src = "/product_Not_Upload.webp"; }}
                        />
                      </Link>

                      <div className="p-4 flex flex-col flex-grow border-t border-slate-50">
                        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50/60 px-2 py-0.5 rounded w-fit mb-2">
                          {product.category}
                        </span>
                        
                        <Link to={`/products/${productId}`} className="font-bold text-slate-800 text-sm line-clamp-2 min-h-[2.5rem] mb-2 hover:text-blue-600 transition">
                          {product.name}
                        </Link>

                        <div className="mt-auto flex items-center justify-between pt-2 border-t border-slate-50">
                          <span className="text-base font-black text-slate-900">
                            {currencySymbol}{product.pricing?.wholesalePrice?.toFixed(2) || "0.00"}
                          </span>
                          
                          <div className="flex items-center gap-1.5">
                            <Link 
                              to={`/products/${productId}`} 
                              className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition"
                              title="View Details"
                            >
                              <IoEyeOutline size={16} />
                            </Link>
                            
                            <button
                              onClick={() => addToCart(product)}
                              disabled={!isAvailable}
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

              {/* Dynamic Pagination Controls Row */}
              {totalPages > 1 && (
                <nav className="flex justify-center items-center gap-2 mt-10 border-t border-slate-100 pt-6">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition disabled:opacity-30 disabled:cursor-not-allowed"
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
                              : "border-slate-200 text-slate-600 hover:bg-slate-50"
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
                    className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <IoChevronForwardOutline size={16} />
                  </button>
                </nav>
              )}
            </>
          )}
        </main>
      </div>
    </section>
  );
}