import React from "react";
import { FaFacebookF, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-50 text-gray-700">
      <div className="max-w-[1499px] mx-auto bg-blue-100 px-4 py-12">
        
        {/* --- Top Section --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* E-Comm */}
          <div className="text-center md:text-left pl-35">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <div className="bg-blue-500 text-white w-8 h-8 flex items-center justify-center rounded-full">
                <span className="text-lg font-bold ">E</span>
              </div>
              <h2 className="text-lg font-semibold">E-Comm</h2>
            </div>
            <p className="mt-4 text-sm">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            </p>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col md:items-center text-center md:text-start">
            <h3 className="text-lg font-semibold mb-2 ">Follow Us</h3>
            <p className="text-sm mb-2 max-w-xs leading-relaxed pl-10">
              Since the 1500s, when an unknown printer took a galley of type and scrambled.
            </p>
            <div className="flex space-x-4 justify-center">
              <a href="#" className="text-blue-600 hover:text-blue-800">
                <FaFacebookF />
              </a>
              <a href="#" className="text-blue-600 hover:text-blue-800">
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Contact Us */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
            <p className="text-sm">
              E-Comm, 4578<br />
              Marmora Road,<br />
              Glasgow D04 89GR
            </p>
          </div>
        </div>

        {/* --- Link Columns --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 mt-12 text-center md:text-left">
          <div>
            <h3 className="font-semibold mb-3 pl-33">Information</h3>
            <ul className="space-y-2 text-sm pl-33">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Information</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 pl-20">Service</h3>
            <ul className="space-y-2 text-sm pl-20">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Information</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 pl-25">My Account</h3>
            <ul className="space-y-2 text-sm pl-25">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Information</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Our Offers</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Information</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        {/* --- Bottom Bar --- */}
        <div className="border-t border-gray-300 py-4 mt-12 flex flex-col md:flex-row items-center justify-center md:justify-between space-y-4 md:space-y-0">
          <p className="text-xs text-gray-500 text-center md:text-left pl-20">
            © 2018 Ecommerce theme by www.bisenbaev.com
          </p>
          <div className="flex space-x-4 justify-center pr-45">
            <img src="/visa.png" alt="Visa" className="h-6" />
            <img src="/Paypal.png" alt="PayPal" className="h-6" />
            <img src="/mastercard.png" alt="Mastercard" className="h-6" />
          </div>
        </div>

      </div>
    </footer>
  );
}
