import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { IoCartOutline, IoHeartOutline } from "react-icons/io5";
import productdata from "../../data/products.json";

export default function Products() {
  const { category } = useParams(); // Hook to fetch parameter directly from your Navbar path router
  const productsList = Array.isArray(productdata) ? productdata : [];

  const uniqueCategories = [
    ...new Set(productsList.map((product) => product.category)),
  ].filter(Boolean);

  const maxProductPrice = productsList.reduce((max, product) => {
    const price = product.pricing?.wholesalePrice || 0;
    return price > max ? price : max;
  }, 100);

  // --- Core Filtering & Sorting State ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState(maxProductPrice);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("");

  // --- Sync State with URL Parameter Changes ---
  useEffect(() => {
    if (category) {
      const matchedCategory = uniqueCategories.find(
        (c) => c.toLowerCase() === category.toLowerCase()
      );
      setSelectedCategory(matchedCategory || category);
    } else {
      setSelectedCategory(""); 
    }
  }, [category]);

  // --- Reset Function ---
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setMaxPrice(maxProductPrice);
    setInStockOnly(false);
    setSortBy("");
  };

  // --- Combined Filter & Sort Processing Pipeline ---
  const filteredAndSortedProducts = productsList
    .filter((product) => {
      const productPrice = product.pricing?.wholesalePrice || 0;
      
      const matchesSearch = searchQuery
        ? product.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category?.toLowerCase().includes(searchQuery.toLowerCase())
        : true;

      const matchesCategory = selectedCategory
        ? product.category?.toLowerCase() === selectedCategory.toLowerCase()
        : true;

      const matchesPrice = productPrice <= maxPrice;

      // Safe access using optional chaining if product.inventory is ever undefined
      const matchesStock = inStockOnly ? ((product.inventory?.stock ?? 0) > 0 || product.inStock === true) : true;

      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    })
    .sort((a, b) => {
      const priceA = a.pricing?.wholesalePrice || 0;
      const priceB = b.pricing?.wholesalePrice || 0;

      if (sortBy === "price-low-high") return priceA - priceB;
      if (sortBy === "price-high-low") return priceB - priceA;
      if (sortBy === "name-az") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <>
      <section className="text-gray-600 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-6 py-6">
          
          {/* Filters Sidebar */}
          <div className="w-full md:w-1/4 bg-slate-100 rounded-lg shadow-sm h-fit sticky top-6">
            <div className="p-5 flex flex-col gap-5">
              <div className="flex justify-between items-center">
                <span className="text-xl font-semibold text-slate-800">
                  Filter Products:
                </span>
                {/* Clear Filters Link */}
                {(searchQuery || selectedCategory || maxPrice !== maxProductPrice || inStockOnly || sortBy) && (
                  <button 
                    onClick={handleResetFilters}
                    className="text-xs font-medium text-blue-600 hover:underline"
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              {/* By Search */}
              <div>
                <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                  Search
                </label>
                
                <input
                  type="text"
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="block w-full rounded-md border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 border outline-none text-slate-700 sm:text-sm"
                />
              </div>

              {/* Sort Dropdown */}
              <div>
                <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-1">
                  Sort By
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="block w-full rounded-md border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 border outline-none text-slate-700 sm:text-sm"
                >
                  <option value="">Default Listing</option>
                  <option value="price-low-high">Price: Low to High</option>
                  <option value="price-high-low">Price: High to Low</option>
                  <option value="name-az">Name: A to Z</option>
                </select>
              </div>

              {/* By Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="block w-full rounded-md border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 border outline-none text-slate-700 sm:text-sm"
                >
                  <option value="">All Categories</option>
                  {uniqueCategories.map((categoryString, index) => (
                    <option key={index} value={categoryString}>
                      {categoryString}
                    </option>
                  ))}
                </select>
              </div>

              {/* By Price */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">
                    Max Price
                  </label>
                  <span className="text-sm font-bold text-blue-600">
                    ${maxPrice.toFixed(2)}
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

              {/* Availability Stock Checkbox */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                <input
                  type="checkbox"
                  id="stock"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="stock" className="text-sm font-medium text-gray-700 cursor-pointer select-none">
                  In Stock Only
                </label>
              </div>

            </div>
          </div>

          {/* Product Cards Container Grid */}
          <div className="w-full md:w-3/4">
            {filteredAndSortedProducts.length === 0 ? (
              <div className="w-full bg-slate-50 min-h-[300px] rounded-lg border border-dashed border-slate-200 flex items-center justify-center p-6 text-slate-400 text-center flex-col gap-2">
                <span>No products match your filter criteria.</span>
                <button 
                  onClick={handleResetFilters}
                  className="text-sm text-blue-600 font-semibold hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAndSortedProducts.map((product) => (
                  <div 
                    key={product.id || product.name} 
                    className="group bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col relative"
                  >
                    <button className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm text-slate-500 hover:text-red-500 transition shadow-sm">
                      <IoHeartOutline className="text-lg" />
                    </button>

                    <div className="aspect-square bg-slate-50 overflow-hidden relative">
                      <img 
                        src={product.image || "/product_Not_Upload.webp"} 
                        alt={product.name}
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition duration-300"
                      />
                    </div>

                    <div className="p-4 flex flex-col flex-grow">
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                        {product.category}
                      </span>
                      <h3 className="font-semibold text-slate-800 text-base line-clamp-2 min-h-[3rem] mb-2">
                        {product.name}
                      </h3>
                      
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <span className="text-lg font-bold text-slate-900">
                          ${product.pricing?.wholesalePrice?.toFixed(2) || "0.00"}
                        </span>
                        
                        <button className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition shadow-sm">
                          <IoCartOutline className="text-base" />
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>
    </>
  );
}