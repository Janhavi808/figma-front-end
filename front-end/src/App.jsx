import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main content area */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row">
        {/* Sidebar */}
        <Sidebar />

        {/* Product Grid */}
        <main className="flex-1">
          <ProductGrid />
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
