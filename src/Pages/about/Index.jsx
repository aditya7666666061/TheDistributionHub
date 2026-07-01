import { IoShieldCheckmarkOutline, IoSpeedometerOutline, IoEarthOutline, IoBusinessOutline } from "react-icons/io5";

export default function About() {
  const stats = [
    { value: "50K+", label: "Products Sourced" },
    { value: "12M+", label: "Annual Shipments" },
    { value: "99.4%", label: "On-Time Delivery" },
    { value: "15,000+", label: "Active Retail Partners" },
  ];

  const pillars = [
    {
      icon: <IoShieldCheckmarkOutline className="text-3xl text-blue-600" />,
      title: "Vetted Supply Chains",
      description: "We work directly with verified manufacturers globally to ensure strict quality assurance, eliminating counterfeit risks and middleman markups.",
    },
    {
      icon: <IoSpeedometerOutline className="text-3xl text-blue-600" />,
      title: "Optimized Logistics",
      description: "Our cross-docking infrastructure and multi-node warehouse network minimize freight times, meaning your inventory replenishes smoothly.",
    },
    {
      icon: <IoEarthOutline className="text-3xl text-blue-600" />,
      title: "Global Procurement",
      description: "Leveraging massive international buying leverage allows us to lock in highly aggressive wholesale tiers that we pass directly to you.",
    },
    {
      icon: <IoBusinessOutline className="text-3xl text-blue-600" />,
      title: "Enterprise Technology",
      description: "From live data feeds to streamlined bulk ordering pipelines, our digital infrastructure fits right into modern retail supply setups.",
    },
  ];

  return (
    <main className="bg-white text-slate-700 min-h-screen">
      {/* Hero Banner Header Section */}
      <section className="relative bg-slate-900 text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/AboutPage/warehouse-operations.webp" 
            alt="Warehouse Operations background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-5xl mx-auto text-center">
          <span className="text-blue-400 text-xs font-bold uppercase tracking-widest block mb-3">
            Powering Modern Enterprise Supply
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            The Distribution Hub
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-medium leading-relaxed">
            We streamline business procurement by bridging the gap between global manufacturing networks and local retail businesses. Scalable, transparent bulk distribution built for growth.
          </p>
        </div>
      </section>

      {/* Core Mission Statement Segment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 text-sm font-bold uppercase tracking-wider block mb-2">
              Who We Serve
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-6">
              The backbone infrastructure for commercial supply chains.
            </h2>
            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-slate-600">
              <p>
                Founded to fix the fragmented wholesale landscape, <strong>The Distribution Hub</strong> serves as a reliable institutional partner for mid-to-large-scale retailers, e-commerce platforms, and industrial commercial outlets. 
              </p>
              <p>
                We strip away complex negotiation hurdles by introducing upfront, multi-tiered wholesale pricing schemes alongside a fully transparent digital order checkout process. 
              </p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md bg-slate-100 aspect-[4/3] relative">
            <img 
              src="/AboutPage/loading-bay-docks.webp" 
              alt="Industrial loading bay docks" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Numerical Data Metrics Grid Banner */}
      <section className="bg-slate-50 border-y border-slate-100 py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-2">
                  {stat.value}
                </span>
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Pillars / Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 text-sm font-bold uppercase tracking-wider block mb-2">
            Why Partner With Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Designed to mitigate standard sourcing friction points
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {pillars.map((pillar, idx) => (
            <div 
              key={idx} 
              className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-200 transition duration-300 flex flex-col sm:flex-row gap-5"
            >
              <div className="p-3 bg-blue-50 rounded-xl h-fit w-fit shrink-0">
                {pillar.icon}
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Section to encourage Account Registration */}
      <section className="bg-blue-600 text-white text-center py-16 px-4 sm:px-6 lg:px-8 rounded-t-[2.5rem]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Ready to Streamline Your Inventory Sourcing?
          </h2>
          <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Create an verified institutional wholesale account with us today to gain instant tier-level wholesale pricing data feeds.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-slate-50 shadow-sm transition">
              Open Corporate Account
            </button>
            <button className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-xl hover:bg-blue-800 border border-blue-500/30 transition">
              Contact Procurement Desk
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}