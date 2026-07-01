import { useState } from "react";
import { IoCallOutline, IoMailOutline, IoLocationOutline, IoTimeOutline } from "react-icons/io5";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    department: "general",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect your submission endpoint logic here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactChannels = [
    {
      icon: <IoCallOutline className="text-xl text-blue-600" />,
      title: "Procurement Desk",
      detail: "+1 (800) 555-0190",
      subDetail: "Extension 4 for Bulk Orders",
    },
    {
      icon: <IoMailOutline className="text-xl text-blue-600" />,
      title: "Enterprise Sales Support",
      detail: "distribution.hub@business-supply.com",
      subDetail: "Response within 2 business hours",
    },
    {
      icon: <IoLocationOutline className="text-xl text-blue-600" />,
      title: "Corporate Headquarters",
      detail: "100 Logistics Blvd, Suite 400",
      subDetail: "Chicago, IL 60611",
    },
    {
      icon: <IoTimeOutline className="text-xl text-blue-600" />,
      title: "Fulfillment Hours",
      detail: "Mon - Fri: 7:00 AM - 6:00 PM EST",
      subDetail: "Weekend Freight Receiving: Closed",
    },
  ];

  return (
    <main className="bg-white text-slate-700 min-h-screen py-12 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="text-blue-600 text-sm font-bold uppercase tracking-wider block mb-2">
            Direct Commercial Lines
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Connect with Logistics & Sourcing
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Have questions regarding container load minimums, customs routing, or setting up credit lines? Contact our operational agents directly.
          </p>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">
          
          {/* Column 1: Informational Department Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 lg:p-8 space-y-8">
              <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-3">
                Corporate Directories
              </h2>
              
              <div className="space-y-6">
                {contactChannels.map((channel, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                      {channel.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 text-sm sm:text-base">
                        {channel.title}
                      </h3>
                      <p className="text-slate-900 font-bold text-base mt-0.5 break-all">
                        {channel.detail}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {channel.subDetail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tiny Corporate Note */}
            <div className="bg-blue-50 border border-blue-100/50 rounded-xl p-4 text-xs sm:text-sm text-blue-800 leading-relaxed">
              <strong>Notice for vendors:</strong> To submit your product catalog for supply integration review, please use our global distribution framework directly instead of standard inquiries.
            </div>
          </div>

          {/* Column 2: Inbound Commercial Message Form */}
          <div className="lg:col-span-7 bg-white border border-slate-100 shadow-sm rounded-2xl p-6 sm:p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Submit Sourcing Request
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="business" className="block text-sm font-medium text-gray-700 mb-1">
                    Registered Business Name
                  </label>
                  <input
                    type="text"
                    id="business"
                    required
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Business Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
                  Target Department
                </label>
                <select
                  id="department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                >
                  <option value="general">General Operations Sourcing Desk</option>
                  <option value="bulk">High Volume Sales / Container Quotes</option>
                  <option value="billing">Credit Lines & Wholesale Accounting</option>
                  <option value="logistics">Freight Tracking / Carrier Dispatch</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Sourcing Specifications / Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  placeholder="Detail product categories or logistical constraints..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-slate-800 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm resize-none"
                />
              </div>

              {isSubmitted && (
                <div className="p-3 bg-green-50 border border-green-200 text-green-800 text-sm font-medium rounded-lg text-center animate-fadeIn">
                  Message logged. A regional desk agent will contact you shortly.
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-sm transition text-center text-sm"
              >
                Transmit Inbound Inquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}