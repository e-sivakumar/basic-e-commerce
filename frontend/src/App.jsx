import React from "react";
import { Routes, Route } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import SuccessPage from "./pages/SuccessPage";
import Header from "./components/Header";
import { Toast } from "./components/Toast";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gray-50">
      <Header />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/success" element={<SuccessPage />} />
        </Routes>
      </main>
      <Toast />
    </div>
  );
}
