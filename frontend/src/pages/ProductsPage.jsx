import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { fetchProducts } from "../utils/api";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();
  const { show } = useToast();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchProducts()
      .then((res) => {
        if (!mounted) return;
        setProducts(res);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load products. Please try later.");
        show("Failed to load products", "error");
      })
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [show]);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl text-slate-700 font-bold"> Our Products</h1>
        <p className="text-sm text-gray-600">{products.length} items</p>
      </div>

      {loading && <div className="text-center py-12">Loading products…</div>}
      {error && <div className="text-center text-red-600">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
