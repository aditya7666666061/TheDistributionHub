import { FaQuoteLeft, FaStar } from "react-icons/fa";
import data from "../../../data/data.json";

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
            What Our Clients Say
          </h2>

          <p className="mt-5 text-slate-600 text-lg">
            Thousands of retailers and distributors trust The Distribution Hub
            for quality products and dependable wholesale service.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 rounded-2xl p-8 shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-2"
            >
              {/* Quote */}
              <FaQuoteLeft className="text-4xl text-blue-600 mb-6" />

              {/* Rating */}
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(item.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Review */}
              <p className="text-slate-600 leading-7 italic">
                "{item.review}"
              </p>

              {/* User */}
              <div className="flex items-center gap-4 mt-8">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-bold text-lg text-slate-900">
                    {item.name}
                  </h4>

                  <p className="text-blue-600 text-sm">
                    {item.company}
                  </p>

                  <p className="text-slate-500 text-sm">
                    {item.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}