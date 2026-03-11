// Footer.jsx
import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white py-16 px-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo and Description */}
          <div>
            <h2 className="text-3xl font-bold text-indigo-950 mb-3">Jadoo.</h2>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              Book your trip in minute, get full Control for much longer.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Company</h3>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>About</li>
              <li>Careers</li>
              <li>Mobile</li>
            </ul>
          </div>

          {/* Contact Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">Contact</h3>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>Help/FAQ</li>
              <li>Press</li>
              <li>Affiliates</li>
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-4">More</h3>
            <ul className="text-gray-500 text-sm space-y-2">
              <li>Airlinefees</li>
              <li>Airline</li>
              <li>Low fare tips</li>
            </ul>
          </div>

          {/* Social Icons + App Store */}
          <div>
            {/* Social Icons */}
            <div className="flex space-x-3 mb-5">
              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow">
                <FaFacebookF size={14} />
              </div>
              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-orange-600 text-white shadow">
                <FaInstagram size={14} />
              </div>
              <div className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow">
                <FaTwitter size={14} />
              </div>
            </div>

            <p className="text-gray-700 font-medium mb-3">Discover our app</p>

            {/* App Store Buttons */}
            <div className="flex space-x-3">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-10"
              />
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="h-10"
              />
            </div>
          </div>
        </div>

        {/* Footer Bottom Text */}
        <div className="text-center mt-14 text-gray-400 text-sm">
          All rights reserved@jadoo.co
        </div>
      </div>
    </footer>
  );
};

export default Footer;
