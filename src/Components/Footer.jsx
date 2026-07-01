import {
  FaInstagramSquare,
  FaTwitterSquare,
  FaFacebookSquare,
  FaWhatsappSquare,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  const quickLinks = [
    { text: "Home", link: "/" },
    { text: "About", link: "/about" },
    { text: "Products", link: "/products" },
    { text: "Contact", link: "/contact" },
  ];

  const companyLinks = [
    { text: "About Us", link: "/about" },
    { text: "Privacy Policy", link: "/privacy-policy" },
    { text: "Terms & Conditions", link: "/terms-and-conditions" },
    { text: "FAQ", link: "/faq" },
  ];

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Logo & About */}
          <div className="max-w-md">
            <img
              src="/FullWhite_logo.webp"
              alt="The Distribution Hub"
              className="h-20 mb-5"
            />

            <p className="text-slate-300 text-sm leading-7">
              At <strong>The Distribution Hub</strong>, our mission is to
              transform the wholesale buying experience by making it more
              accessible, transparent, and efficient. We partner with trusted
              suppliers to deliver quality products at competitive prices,
              enabling businesses of all sizes to purchase with confidence.
            </p>
          </div>

          {/* Right Side */}
          <div className="flex flex-col gap-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
              {/* Quick Links */}
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Quick Links
                </h3>

                <ul className="space-y-3">
                  {quickLinks.map((item) => (
                    <li key={item.text}>
                      <Link
                        to={item.link}
                        className="text-slate-300 hover:text-blue-400 transition"
                      >
                        {item.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Company
                </h3>

                <ul className="space-y-3">
                  {companyLinks.map((item) => (
                    <li key={item.text}>
                      <Link
                        to={item.link}
                        className="text-slate-300 hover:text-blue-400 transition"
                      >
                        {item.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Contact Us
                </h3>

                <ul className="space-y-3 text-slate-300">
                  <li>📍 Mumbai, Maharashtra</li>
                  <li>📞 +91 98765 43210</li>
                  <li>✉️ info@distributionhub.com</li>
                </ul>
              </div>
            </div>

            {/* Social Icons */}
            <div>
              <h3 className="text-xl font-semibold mb-4">
                Follow Us
              </h3>

              <div className="flex gap-4 text-3xl">
                <Link
                  href="#"
                  className="text-pink-500 hover:scale-110 transition"
                >
                  <FaInstagramSquare />
                </Link>

                <Link
                  href="#"
                  className="text-blue-500 hover:scale-110 transition"
                >
                  <FaFacebookSquare />
                </Link>

                <Link
                  href="#"
                  className="text-green-500 hover:scale-110 transition"
                >
                  <FaWhatsappSquare />
                </Link>

                <Link
                  href="#"
                  className="text-sky-500 hover:scale-110 transition"
                >
                  <FaTwitterSquare />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-slate-700 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()} The Distribution Hub. All Rights
            Reserved.
          </p>

          <p>Designed & Developed with ❤️</p>
        </div>
      </div>
    </footer>
  );
}