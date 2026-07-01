import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Herosection() {
  return (
    <section
        className="relative min-h-[90vh] flex items-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/HomePage/HeroImage.webp')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/30"></div>

        <div className="relative max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 py-16">
          <div className="max-w-xl lg:max-w-2xl">
            <span className="inline-block bg-blue-100 text-slate-900 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-5">
              India's Trusted B2B Wholesale Marketplace
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Your Trusted <span className="text-blue-600">Wholesale</span>
              <br />
              Distribution Partner
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-700 leading-7 sm:leading-8">
              The Distribution Hub connects retailers, businesses, and bulk
              buyers with trusted suppliers across multiple product categories.
              Get competitive pricing, reliable delivery, and quality
              products—all in one place.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link
                to="/products"
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition"
              >
                Explore Products
                <FaArrowRight />
              </Link>

              <Link
                to="/contact"
                className="flex items-center justify-center border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold transition"
              >
                Become a Seller
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-12">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-blue-600">
                  500+
                </h2>
                <p className="text-sm sm:text-base text-slate-700">Products</p>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-blue-600">
                  100+
                </h2>
                <p className="text-sm sm:text-base text-slate-700">Suppliers</p>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-blue-600">
                  1000+
                </h2>
                <p className="text-sm sm:text-base text-slate-700">
                  Happy Clients
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
