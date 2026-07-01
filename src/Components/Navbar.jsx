import { useState } from "react";
import { IoCartOutline } from "react-icons/io5";
import { IoMdHeart } from "react-icons/io";
import { Link } from "react-router-dom";
import products from "../data/products.json";

export default function Navbar() {
  const uniqueCategories = [
    ...new Set(
      Array.isArray(products)
        ? products.map((product) => product.category)
        : [products.category],
    ),
  ].filter(Boolean);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 h-20">
        {/* Logo */}
        <div>
          <Link to="/">
            <img
              src="./FullBlue_logo.webp"
              alt="Logo"
              className="h-16 object-contain cursor-pointer"
            />
          </Link>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center gap-8 text-lg font-semibold text-slate-700">
            <Link to="/" className="cursor-pointer hover:text-blue-600 transition">
              Home
            </Link>

            {/* Products Dropdown Wrapper */}
            <div
              className="relative py-2"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <Link to="/products" className="cursor-pointer hover:text-blue-600 transition">
                Products
              </Link>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute left-0 top-full mt-1 w-56 bg-white border border-slate-100 rounded-lg shadow-xl py-2">
                  {uniqueCategories.map((categoryString, index) => (
                    <Link
                      key={index}
                      to={`/products/${categoryString.toLowerCase()}`}
                      onClick={() => setIsDropdownOpen(false)} // Closes dropdown cleanly on click
                      className="block px-4 py-2.5 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition"
                    >
                      {categoryString}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/about" className="cursor-pointer hover:text-blue-600 transition">
              About
            </Link>

            <Link to="/contact" className="cursor-pointer hover:text-blue-600 transition">
              Contact
            </Link>

            <Link to="/wishlist" className="cursor-pointer hover:text-red-500 transition text-2xl flex items-center">
              <IoMdHeart />
            </Link>

            <Link to="/cart" className="cursor-pointer hover:text-blue-600 transition text-2xl flex items-center">
              <IoCartOutline />
            </Link>
          </ul>
        </nav>
      </div>
    </header>
  );
}