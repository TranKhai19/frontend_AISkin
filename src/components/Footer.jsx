import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-sky-50 border-t border-sky-200">
      <div className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + Description */}
        <div>
          <div className="h-12 w-auto object-contain">
            <img src="/img/logo.png" alt="AISkin Logo" className="w-44 h-12" />
            <h2 className="text-2xl font-bold text-sky-600"></h2>
          </div>
          <p className="text-gray-500 text-base leading-relaxed">
            Experience personalized medical care from the comfort of your home.
          </p>

          {/* Social icons */}
          <div className="flex space-x-4 mt-6">
            <a href="#" className="text-sky-500 hover:text-sky-600">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="text-sky-500 hover:text-sky-600">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="text-sky-500 hover:text-sky-600">
              <FaLinkedinIn size={20} />
            </a>
            <a href="#" className="text-sky-500 hover:text-sky-600">
              <FaYoutube size={22} />
            </a>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-sky-500 font-bold mb-3">Support</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-sky-600">Getting Started</a></li>
            <li><a href="#" className="hover:text-sky-600">FAQS</a></li>
            <li><a href="#" className="hover:text-sky-600">Help Articles</a></li>
            <li><a href="#" className="hover:text-sky-600">Report an issue</a></li>
            <li><a href="#" className="hover:text-sky-600">Contact Help Desk</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sky-500 font-bold mb-3">Services</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-sky-600">Booking appointments</a></li>
            <li><a href="#" className="hover:text-sky-600">Online consultations</a></li>
            <li><a href="#" className="hover:text-sky-600">Prescriptions</a></li>
            <li><a href="#" className="hover:text-sky-600">Medicine Refills</a></li>
            <li><a href="#" className="hover:text-sky-600">Medical Notes</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-sky-500 font-bold mb-3">Legal</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-sky-600">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-sky-600">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-sky-600">Cookie Notice</a></li>
            <li><a href="#" className="hover:text-sky-600">Cookie Preferences</a></li>
            <li><a href="#" className="hover:text-sky-600">Trust Center</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom line */}
      <div className="border-t border-sky-200 text-center text-gray-500 text-sm py-4">
        © 2025 <span className="text-sky-600 font-semibold">AI Skin Project</span>. All Rights Reserved.
      </div>
    </footer>
  );
}
