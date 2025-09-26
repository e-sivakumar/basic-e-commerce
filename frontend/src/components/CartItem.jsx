import React from "react";
import { useToast } from "../context/ToastContext";

export default function CartItem({ item, onRemove, onUpdate }) {
    const API_BASE = import.meta.env.VITE_API_BASE || '';
    const { show } = useToast();

    const handleIncrease = () => onUpdate(item.id, item.qty + 1);
    const handleDecrease = () => {
        if (item.qty > 1) {
            onUpdate(item.id, item.qty - 1);
        } else {
            onRemove(item.id);
            show(`${item.name} removed from cart`);
        }
    };
    const fallbackImage = "/images/default-image.jpg";

    return (
        <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow-sm">
            <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                <img
                    src={`${API_BASE}${item.image}`}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                        e.currentTarget.src = fallbackImage;
                    }}
                />
            </div>

            <div className="flex-1">
                <div className="flex items-start justify-between">
                    <div>
                        <h4 className="font-semibold">{item.name}</h4>
                        <div className="text-sm text-gray-500">₹{item.price}</div>
                    </div>

                    <div className="text-sm text-gray-600">₹{item.price * item.qty}</div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                    <button
                        onClick={handleDecrease}
                        className="px-2 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                        aria-label={`Decrease quantity of ${item.name}`}
                    >
                        –
                    </button>
                    <span className="px-3 text-black font-semibold">{item.qty}</span>
                    <button
                        onClick={handleIncrease}
                        className="px-2 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                        aria-label={`Increase quantity of ${item.name}`}
                    >
                        +
                    </button>
                    <button
                        onClick={() => {
                            show(`${item.name} removed from cart`);
                            onRemove(item.id)
                        }
                        }
                        className="ml-4 text-sm bg-red-600 hover:bg-red-700 "
                    >
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
}
