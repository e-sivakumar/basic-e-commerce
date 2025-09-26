import React from "react";
import { Link } from "react-router-dom";

export default function SuccessPage() {
  return (
    <div className="max-w-xl mx-auto text-center bg-white p-8 rounded-lg shadow">
      <h2 className="text-2xl font-bold text-green-600 mb-2">Order placed successfully!</h2>
      <p className="text-gray-600 mb-4">Thank you for your order. Your order will be delivered soon.</p>
      <Link to="/" className="inline-block px-4 py-2 bg-indigo-600 text-slate-100 hover:text-slate-50 rounded hover:bg-indigo-700">Back to products</Link>
    </div>
  );
}
