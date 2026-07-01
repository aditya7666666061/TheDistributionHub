import {
  FaBoxOpen,
  FaTruckMoving,
  FaUsers,
  FaMapMarkedAlt,
  FaShoppingBasket,
  FaCookieBite,
  FaGlassWhiskey,
  FaPumpSoap,
  FaBroom,
  FaCapsules,
  FaPaw,
  FaLaptop,
} from "react-icons/fa";
import data from "../../../data/data.json"

export default function Categories() {
  const icons = {
    FaBoxOpen,
    FaTruckMoving,
    FaUsers,
    FaMapMarkedAlt,
    FaShoppingBasket,
    FaCookieBite,
    FaGlassWhiskey,
    FaPumpSoap,
    FaBroom,
    FaCapsules,
    FaPaw,
    FaLaptop,
  };
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Browse Categories
          </span>

          <h2 className="text-4xl font-bold text-slate-900 mt-3">
            Shop by Category
          </h2>

          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Explore our extensive collection of wholesale products from trusted
            suppliers across multiple business categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {data.categories.map((category, index) => {
            const Icon = icons[category.icon];

            return (
              <div
                key={index}
                className="group bg-slate-100 hover:bg-blue-500 rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 group-hover:bg-white flex items-center justify-center transition">
                  {Icon && <Icon className="text-4xl text-blue-600" />}
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-800 group-hover:text-white">
                  {category.name}
                </h3>

                <p className="mt-2 text-slate-500 group-hover:text-blue-100">
                  {category.products}
                </p>

                <button className="mt-6 bg-blue-600 group-hover:bg-white group-hover:text-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition">
                  View Products
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
