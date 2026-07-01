import { Link } from "react-router-dom";
import data from "../../../data/products.json";

export default function Categories() {
  const uniqueCategories = data.reduce((acc, current) => {
    const x = acc.find((item) => item.category === current.category);
    if (!x) {
      return acc.concat([current]);
    } else {
      return acc;
    }
  }, []);

  const isScrollable = uniqueCategories.length > 4;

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

        {/* Categories Horizontal Scroll Wrapper */}
        <div className="w-full overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-blue-600 scrollbar-track-slate-100 scroll-smooth">
          <div
            className={`flex gap-8 ${
              isScrollable ? "justify-start" : "lg:justify-center"
            }`}
          >
            {uniqueCategories.map((category, index) => {
              return (
                <div
                  key={index}
                  className="group bg-slate-100 hover:bg-blue-900 rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl cursor-pointer w-[280px] sm:w-[320px] lg:w-[calc(25%-1.5rem)] shrink-0"
                >
                  <h3 className="mt-6 text-2xl font-bold text-slate-800 group-hover:text-white">
                    {category.category}
                  </h3>

                  <p className="mt-2 text-slate-500 group-hover:text-blue-100">
                    {category.subCategory}
                  </p>
                  <button className="mt-6 bg-blue-600 group-hover:bg-white group-hover:text-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition">
                    <Link to={`products/category/${category.category.toLowerCase()}`}>
                      View Products
                    </Link>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
