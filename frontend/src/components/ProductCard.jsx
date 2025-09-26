import React from "react";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";

export default function ProductCard({ product }) {
    const API_BASE = import.meta.env.VITE_API_BASE || '';
    const fallbackImage = "/images/default-image.jpg";
    const { cart, addToCart, updateQty, removeFromCart } = useCart();

    const existing = cart.items.find((i) => i.id === product.id);
    const { show } = useToast();


    const handleIncrease = () => {
        if (existing) {
            updateQty(product.id, existing.qty + 1);
        } else {
            addToCart(product);
            show(`${product.name} added to cart`);
        }
    };

    const handleDecrease = () => {
        if (existing) {
            if (existing.qty > 1) {
                updateQty(product.id, existing.qty - 1);
            } else {
                removeFromCart(product.id);
                show(`${product.name} removed from cart`);
            }
        }
    };


    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow transform hover:-translate-y-1 duration-500 overflow-hidden">
            <div className="h-48 md:h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                    src={`${API_BASE}${product.image}`}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.currentTarget.src = fallbackImage;
                    }}
                />
            </div>

            <div className="p-4">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>

                <div className="mt-4 flex items-center justify-between">
                    <div className="text-indigo-600 font-bold text-lg">₹{product.price}</div>
                    {!existing ? (
                        <button
                            onClick={handleIncrease}
                            className="px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
                            aria-label={`Add ${product.name} to cart`}
                        >
                            Add
                        </button>
                    ) : (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleDecrease}
                                className="px-2 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                                aria-label={`Decrease quantity of ${product.name}`}
                            >
                                –
                            </button>
                            <span className="px-2 text-black font-semibold">{existing.qty}</span>
                            <button
                                onClick={handleIncrease}
                                className="px-2 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                                aria-label={`Increase quantity of ${product.name}`}
                            >
                                +
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
