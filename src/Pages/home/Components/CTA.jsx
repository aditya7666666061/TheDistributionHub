import {
  FaArrowRight,
  FaPhoneAlt,
  FaCheckCircle,
  FaBoxOpen,
  FaTruck,
  FaUsers,
  FaHandshake,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500"></div>

      {/* Decorative Blur */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-white/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 md:p-16">

          {/* Badge */}
          <div className="flex justify-center">
            <span className="bg-white/20 text-white px-5 py-2 rounded-full text-sm font-semibold uppercase tracking-widest">
              🚀 Grow Your Business Today
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-center mt-8 text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Ready to Scale Your
            <span className="block text-yellow-300">
              Wholesale Business?
            </span>
          </h2>

          {/* Description */}
          <p className="max-w-3xl mx-auto mt-6 text-center text-blue-100 text-lg leading-8">
            Join thousands of retailers, distributors and wholesalers buying
            directly from trusted suppliers with the best wholesale prices,
            nationwide delivery, and dedicated customer support.
          </p>

          {/* Trust Points */}
          <div className="flex flex-wrap justify-center gap-8 mt-10 text-white">
            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-green-300" />
              <span>Verified Suppliers</span>
            </div>

            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-green-300" />
              <span>Secure Payments</span>
            </div>

            <div className="flex items-center gap-2">
              <FaCheckCircle className="text-green-300" />
              <span>Fast Delivery</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-5">
            <Link
              to="/products"
              className="group inline-flex items-center justify-center gap-3 bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold shadow-xl transition duration-300"
            >
              Explore Products
              <FaArrowRight className="group-hover:translate-x-1 transition" />
            </Link>

            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-3 border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-4 rounded-xl font-bold transition duration-300"
            >
              <FaPhoneAlt />
              Contact Sales
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-10 border-t border-white/20">

            <div className="text-center">
              <FaBoxOpen className="mx-auto text-4xl text-yellow-300 mb-4" />
              <h3 className="text-4xl font-bold text-white">500+</h3>
              <p className="text-blue-100 mt-2">Products</p>
            </div>

            <div className="text-center">
              <FaHandshake className="mx-auto text-4xl text-yellow-300 mb-4" />
              <h3 className="text-4xl font-bold text-white">100+</h3>
              <p className="text-blue-100 mt-2">Suppliers</p>
            </div>

            <div className="text-center">
              <FaUsers className="mx-auto text-4xl text-yellow-300 mb-4" />
              <h3 className="text-4xl font-bold text-white">1000+</h3>
              <p className="text-blue-100 mt-2">Happy Clients</p>
            </div>

            <div className="text-center">
              <FaTruck className="mx-auto text-4xl text-yellow-300 mb-4" />
              <h3 className="text-4xl font-bold text-white">200+</h3>
              <p className="text-blue-100 mt-2">Cities Served</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}