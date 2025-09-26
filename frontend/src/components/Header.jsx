import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { cart } = useCart();
  const count = cart.items.reduce((s, i) => s + i.qty, 0);
  const loc = useLocation();

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold text-indigo-600">E-Store</div>
        </Link>

        <nav className="flex items-center gap-4">
          <Link to="/" className={`px-3 py-2 rounded ${loc.pathname === "/" ? "bg-indigo-50 text-indigo-600" : "text-gray-600 hover:bg-gray-100"}`}>
            Products
          </Link>

          <Link to="/cart" className={`relative px-3 py-2 rounded ${loc.pathname === "/cart" ? "bg-indigo-50 text-indigo-600" : "text-gray-600 hover:bg-gray-100"} flex items-center gap-2`}>
            Cart
            <span className="ml-1 inline-flex items-center justify-center w-6 h-6 bg-indigo-600 text-white text-xs rounded-full">
              {count}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
