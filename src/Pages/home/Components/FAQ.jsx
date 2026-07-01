import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import data from "../../../data/data.json";

export default function FAQ() {
  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            FAQ
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 text-slate-600 text-lg">
            Find answers to the most common questions about wholesale ordering,
            delivery, payments, and supplier partnerships.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-5">
          {data.faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left px-6 py-5 hover:bg-slate-50 transition-colors duration-300"
              >
                <h3 className="font-semibold text-lg text-slate-900">
                  {faq.question}
                </h3>

                <div
                  className={`transition-transform duration-300 ${
                    active === index ? "rotate-180" : ""
                  }`}
                >
                  <FaChevronDown className="text-blue-600" />
                </div>
              </button>

              <div
                className={`grid transition-all duration-500 ease-in-out ${
                  active === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 text-slate-600 leading-7">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
