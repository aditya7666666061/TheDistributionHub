import { FaArrowRight, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import data from "../../../data/products.json";

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-14">
          <div>
            <span className="text-blue-600 font-semibold uppercase tracking-widest">
              Featured Products
            </span>

            <h2 className="text-4xl font-bold text-slate-900 mt-3">
              Best Selling Wholesale Products
            </h2>

            <p className="text-slate-600 mt-4 max-w-2xl">
              Discover our most popular wholesale products trusted by retailers
              and businesses across India.
            </p>
          </div>

          <Link
            to="/products"
            className="mt-6 md:mt-0 flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
          >
            View All Products
            <FaArrowRight />
          </Link>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.slice(0, 4).map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
            >
              <div className="overflow-hidden bg-slate-100">
                <img
                  src="/product_Not_Upload.webp"
                  alt={product.name}
                  className="w-full h-60 object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              <div className="p-6">
                <span className="text-sm font-medium text-blue-600">
                  {product.category} | {product.subCategory}
                </span>

                <h3 className="text-xl font-bold mt-2">{product.name}</h3>

                <p className="text-slate-500 text-sm mt-1">{product.brand}</p>

                <div className="flex items-center gap-1 mt-3">
                  <FaStar className="text-yellow-500" />
                  <span>{product.rating.average}</span>
                  <span className="text-slate-400">
                    ({product.rating.reviews} reviews)
                  </span>
                </div>

                <div className="mt-4">
                  <span className="text-3xl font-bold text-blue-600">
                    ₹{product.pricing.wholesalePrice}
                  </span>

                  <span className="ml-2 text-slate-400 line-through">
                    ₹{product.pricing.currency}
                  </span>

                  <p className="text-sm text-slate-500 mt-2">MOQ: 20 Units</p>

                  <p className="text-sm text-green-600">
                    Stock: {product.inventory.stock} Units
                  </p>
                </div>

                <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">
                  <Link to={`/products/${product.id || product.name}`}>View Details</Link>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
