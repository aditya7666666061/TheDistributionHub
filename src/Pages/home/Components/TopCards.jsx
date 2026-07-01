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
import data from "../../../data/data.json";

export default function TopCards() {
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
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Our Achievements
          </span>

          <h2 className="text-4xl font-bold text-slate-900 mt-3">
            Numbers That Speak for Us
          </h2>

          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            We connect businesses with trusted suppliers while ensuring
            competitive pricing, reliable logistics, and exceptional service.
          </p>
        </div>
        {/* Stats */}
        <div className="grid grid-cols-4 gap-5">
          {/* Stats Grid */}
          {data.stats.map((item, index) => {
            const Icon = icons[item.icon];

            return (
              <div
                key={index}
                className="bg-white hover:bg-blue-50 p-8 rounded-xl shadow hover:scale-105 transition duration-300"
              >
                <Icon className="text-4xl text-blue-600 mb-4" />

                <h3 className="text-3xl font-bold">{item.number}</h3>

                <h4 className="text-xl font-semibold">{item.title}</h4>

                <p className="text-slate-500">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
