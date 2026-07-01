import {
  FaSearch,
  FaShoppingCart,
  FaClipboardCheck,
  FaTruck,
} from "react-icons/fa";
import data from "../../../data/data.json";

export default function HowItWorks() {
  const icons = {
    FaSearch,
    FaShoppingCart,
    FaClipboardCheck,
    FaTruck,
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Simple Process
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
            How It Works
          </h2>

          <p className="mt-5 text-slate-600 text-lg">
            Ordering wholesale products has never been easier. Follow these
            simple steps to grow your business.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.howItWorks.map((step, index) => {
            const Icon = icons[step.icon];

            return (
              <div
                key={index}
                className="relative bg-slate-50 rounded-2xl p-8 text-center hover:shadow-xl transition duration-300 group"
              >
                {/* Step Number */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shadow-lg">
                  Step {index + 1}
                </div>

                {/* Icon */}
                <div className="w-20 h-20 mx-auto mt-6 rounded-full bg-blue-100 group-hover:bg-blue-600 flex items-center justify-center transition">
                  {Icon && (
                    <Icon className="text-4xl text-blue-600 group-hover:text-white transition" />
                  )}
                </div>

                {/* Title */}
                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-slate-600 leading-7">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}