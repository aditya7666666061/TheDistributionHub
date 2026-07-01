import data from "../../../data/data.json";

export default function TopBrands() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Trusted Brands
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
            Brands We Distribute
          </h2>

          <p className="mt-5 text-slate-600 text-lg">
            We partner with India's leading FMCG and consumer brands to deliver
            genuine products at competitive wholesale prices.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-8">
          {data.brands.map((brand, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-4 shadow-sm group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex items-center justify-center"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-30 object-contain grayscale group-hover:grayscale-0 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}