import React, { useState } from "react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="md:hidden fixed top-24 left-4 z-50 bg-blue-500 text-white p-2 rounded-md shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "Close Filters" : "Open Filters"}
      </button>

      {/* Sidebar */}
      <aside
        className={`bg-white overflow-y-auto md:block transition-transform duration-300 md:w-72 w-full md:relative ${
          isOpen
            ? "translate-x-0 fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] shadow-lg"
            : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Hot Deals */}
        <div className="bg-gray-100 rounded p-4 mb-6 h-[500px] mt-[80px]">
          <h3 className="font-semibold text-base mb-8">Hot Deals</h3>
          <ul className="space-y-13 text-sm text-gray-700">
            {[
              { name: "Nike", count: 2 },
              { name: "Airmax", count: 48 },
              { name: "Adidas", count: 15 },
              { name: "Vans", count: 23 },
              { name: "All star", count: 1 },
              { name: "Adidas", count: 1 },
            ].map((item, idx) => (
              <li key={idx} className="flex justify-between">
                <span>{item.name}</span>
                <span>({item.count})</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Prices */}
        <div className="bg-gray-100 rounded p-4 mb-6 h-[200px]">
          <h3 className="font-semibold text-base mb-9">Prices</h3>
          <div className="flex justify-between items-center mb-4 text-gray-500 text-sm">
            <span>Ranges:</span>
            <span>$13.99 - $25.99</span>
          </div>
          <input type="range" className="w-full" min="13.99" max="25.99" />
        </div>

        {/* Colors */}
        <div className="bg-gray-100 rounded p-4 mb-6 h-[160px]">
          <h3 className="font-semibold text-base mb-10">Color</h3>
          <div className="flex justify-between mt-3">
            <span className="w-5 h-5 rounded-full bg-black border"></span>
            <span className="w-5 h-5 rounded-full bg-pink-500"></span>
            <span className="w-5 h-5 rounded-full bg-yellow-400"></span>
            <span className="w-5 h-5 rounded-full bg-blue-500"></span>
            <span className="w-5 h-5 rounded-full bg-red-500"></span>
            <span className="w-5 h-5 rounded-full bg-green-500"></span>
          </div>
        </div>

        {/* Brand */}
        <div className="bg-gray-100 rounded p-4 mb-6 h-[300px]">
          <h3 className="font-semibold text-base mb-4">Brand</h3>
          <ul className="space-y-12 text-sm text-gray-700">
            {[
              { name: "Nike", count: 99 },
              { name: "Adidas", count: 99 },
              { name: "Siemens", count: 99 },
              { name: "Nike", count: 99 },
            ].map((b, i) => (
              <li key={i} className="flex justify-between">
                <span>{b.name}</span>
                <span>({b.count})</span>
              </li>
            ))}
          </ul>
        </div>

        {/* More */}
        <div className="bg-gray-100 rounded p-4 text-center h-[69px]">
          <p className="text-sm text-gray-600 mb-1">More</p>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
