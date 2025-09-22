import React, { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="fixed w-full z-10">
      {/* Outer background (full width) */}
      <div className="w-full bg-gray-50 shadow">
        {/* Inner content (limited width like sidebar + product grid) */}
        <div className="max-w-[1499px] mx-auto bg-white px-4 h-16 flex items-center justify-between">
          
          {/* Logo + Mobile Menu */}
          <div className="flex items-center">
            <button
              className="md:hidden mr-3 text-gray-700"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <div className="flex items-center space-x-2">
              <img
                src="/icon (3).png"
                alt="E-Comm Logo"
                className="h-8 w-8 object-contain"
              />
              <span className="font-bold text-lg">E-Comm</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
            <a href="#" className="text-blue-500 tracking-wider">HOME</a>
            <a href="#" className="hover:text-blue-500 tracking-widest">BAG</a>
            <a href="#" className="hover:text-blue-500 tracking-widest">SNEAKERS</a>
            <a href="#" className="hover:text-blue-500 tracking-widest">BELT</a>
            <a href="#" className="hover:text-blue-500 tracking-widest">CONTACT</a>
          </nav>

          {/* Cart */}
          <div className="flex items-center space-x-2">
            <ShoppingCart className="h-5 w-5" />
            <span className="text-sm">items</span>
            <span className="text-sm">$0.00</span>
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={toggleMenu}
        ></div>
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out md:hidden overflow-y-auto ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Header */}
        <div className="p-5 border-b flex items-center space-x-2">
          <img
            src="/icon (3).png"
            alt="E-Comm Logo"
            className="h-8 w-8 object-contain"
          />
          <span className="font-bold text-lg">E-Comm</span>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex flex-col p-5 space-y-5 text-gray-700 font-medium">
          <a href="#" className="text-blue-500 tracking-wider py-2">HOME</a>
          <a href="#" className="hover:text-blue-500 tracking-widest py-2">BAG</a>
          <a href="#" className="hover:text-blue-500 tracking-widest py-2">SNEAKERS</a>
          <a href="#" className="hover:text-blue-500 tracking-widest py-2">BELT</a>
          <a href="#" className="hover:text-blue-500 tracking-widest py-2">CONTACT</a>
        </nav>
      </div>
    </header>
  );
}
