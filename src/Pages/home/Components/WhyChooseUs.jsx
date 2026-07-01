import {
  FaShieldAlt,
  FaTruck,
  FaTags,
  FaHeadset,
  FaHandshake,
  FaBoxOpen,
} from "react-icons/fa";
import data from "../../../data/data.json";

export default function WhyChooseUs() {
  const icons = {
    FaShieldAlt,
    FaTags,
    FaTruck,
    FaHandshake,
    FaHeadset,
    FaBoxOpen,
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Why Choose Us
          </span>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-slate-900">
            Why Businesses Trust The Distribution Hub
          </h2>

          <p className="mt-5 text-slate-600 text-lg">
            We simplify wholesale purchasing by connecting retailers with
            trusted suppliers, competitive pricing, and reliable logistics
            across India.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.features.map((item, index) => {
            const Icon = icons[item.icon];

            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-blue-100 group-hover:bg-blue-600 flex items-center justify-center transition">
                  {Icon && (
                    <Icon className="text-3xl text-blue-600 group-hover:text-white transition" />
                  )}
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-slate-600 leading-7">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}