import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const products = [
  { name: "Nike Air Max 270 React", price: "$299.43", oldPrice: "$534.33", img: "/image Product (17).png", hot: true },
  { name: "Nike Air Max 270 React", price: "$299.43", oldPrice: "$534.33", img: "/image-product-16.png", hot: true },
  { name: "Nike Air Max 270 React", price: "$299.43", oldPrice: "$534.33", img: "/image Product (19).png", hot: true },
  { name: "Nike Air Max 270 React", price: "$299.43", oldPrice: "$534.33", img: "/Product Picture02 (2).png", hot: true },
  { name: "Nike Air Max 270 React", price: "$299.43", oldPrice: "$534.33", img: "/product-picture-02.png", hot: true },
  { name: "Nike Air Max 270 React", price: "$299.43", oldPrice: "$534.33", img: "/product-picture-01.png", hot: true },
];

export default function ProductGrid() {
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const handleClick = (page = currentPage) => {
    setLoading(true);
    setTimeout(() => {
      setCurrentPage(page);
      setLoading(false);
    }, 500);
  };

  return (
    <main className="flex-1 p-2 sm:p-4">
      {/* Hero */}
      <div className="relative bg-blue-500 text-white rounded-xl mb-4 sm:mb-6 w-full h-[190px] md:h-[350px] mt-20 sm:mt-16">
        <div className="absolute left-2 sm:left-4 md:left-8 top-1/2 transform -translate-y-1/2 w-[180px] sm:w-[250px] md:w-[380px]">
          <h2 className="text-base sm:text-lg md:text-2xl font-semibold leading-snug">
            Adidas Men Running
          </h2>
          <p className="text-xs sm:text-sm md:text-sm mt-1 sm:mt-2">
            Performance and design. Taken right to the edge.
          </p>
          <button
            onClick={() => alert("Redirect to Shop Page!")}
            className="mt-2 sm:mt-3 px-2 sm:px-3 py-1 sm:py-2 bg-white text-blue-500 font-medium rounded text-xs sm:text-sm md:text-base hover:bg-gray-100 transition-colors duration-300 w-full sm:w-auto text-center"
          >
            Shop Now
          </button>
        </div>
        <img
          src="/shoes-shoe-png-transparent-shoe-images-pluspng-17 1 (2).png"
          alt="Adidas Running"
          loading="lazy"
          className="absolute right-1 sm:right-4 md:right-14 top-1/2 transform -translate-y-1/2 w-[120px] sm:w-[200px] md:w-[442px] h-[80px] sm:h-[120px] md:h-[221px] object-contain transition-all duration-500"
        />
      </div>

      {/* Sort / Filter */}
<div className="flex flex-col sm:flex-row items-center bg-white rounded px-2 sm:px-4 py-2 mb-4 justify-between w-full text-xs sm:text-sm">
  <div className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-4 w-full sm:w-auto mb-2 sm:mb-0">
    <span className="font-semibold text-xs sm:text-sm">13 Items</span>
    <div className="flex items-center gap-1 sm:gap-2">
      <span>Sort By</span>
      <select className="px-1 py-0.5 sm:px-2 sm:py-1 text-xs sm:text-sm border-gray-300 focus:ring-1 focus:ring-blue-500 focus:outline-none">
        <option>Name</option>
        <option>Price</option>
      </select>
    </div>
    <div className="flex items-center gap-1 sm:gap-2">
      <span>Show</span>
      <select className="px-1 py-0.5 sm:px-2 sm:py-1 text-xs sm:text-sm border-gray-300 focus:ring-1 focus:ring-blue-500 focus:outline-none">
        <option>12</option>
        <option>24</option>
      </select>
    </div>
  </div>
  <div className="flex items-center gap-2 sm:gap-4 mt-1 sm:mt-0">
    <div className="grid grid-cols-3 grid-rows-3 gap-0.5 sm:gap-1">
      {Array.from({ length: 9 }).map((_, i) => (
        <span key={i} className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-gray-700 rounded-full block"></span>
      ))}
    </div>
    <div className="flex flex-col justify-between h-3 sm:h-4">
      <span className="w-2 h-[1px] sm:w-3 sm:h-[2px] bg-gray-700 block"></span>
      <span className="w-2 h-[1px] sm:w-3 sm:h-[2px] bg-gray-700 block"></span>
      <span className="w-2 h-[1px] sm:w-3 sm:h-[2px] bg-gray-700 block"></span>
    </div>
  </div>
</div>


      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:grid-cols-3 w-full transition-opacity duration-500">
        {products.map((p, idx) => (
          <div
            key={idx}
            className={`bg-white rounded-lg border-2 border-gray-300 overflow-hidden relative cursor-pointer transition-opacity duration-500 ${
              loading ? "opacity-50" : "opacity-100"
            }`}
            onClick={() => handleClick(currentPage)}
          >
            {p.hot && (
              <span className="absolute top-1 left-1 sm:top-2 sm:left-2 bg-red-500 text-white text-xs px-1 py-0.5 rounded">HOT</span>
            )}
            <img
              src={p.img}
              alt={p.name}
              loading="lazy"
              className="w-full h-[150px] sm:h-[200px] md:h-[290px] object-contain transition-transform duration-500 hover:scale-105"
            />
            <div className="p-2 sm:p-3 text-center">
              <h3 className="font-semibold text-xs sm:text-sm md:text-sm cursor-pointer">{p.name}</h3>
              <div className="flex justify-center mt-1 mb-1 sm:mb-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <FaStar
                    key={n}
                    className={`mr-0.5 sm:mr-1 text-xs sm:text-sm md:text-base ${n <= 3 ? "text-yellow-400" : "text-gray-200"}`}
                  />
                ))}
              </div>
              <div className="mt-1 sm:mt-2 space-x-1 sm:space-x-2">
                <span className="text-blue-500 font-bold text-xs sm:text-sm md:text-base">{p.price}</span>
                {p.oldPrice && (
                  <span className="text-gray-400 line-through text-xs sm:text-sm">{p.oldPrice}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mx-auto mt-4 sm:mt-6 flex justify-center items-center gap-1 sm:gap-2 bg-gray-100 rounded w-full h-[40px] sm:h-[50px] md:h-[68.94px]">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => handleClick(n)}
            className={`w-6 h-6 sm:w-8 sm:h-8 md:w-12 md:h-12 flex items-center justify-center rounded transition-colors duration-300 text-xs sm:text-sm md:text-base ${
              n === currentPage ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </main>
  );
}
