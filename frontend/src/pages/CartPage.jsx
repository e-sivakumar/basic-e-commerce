import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import FormInput from "../components/FormInput";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { placeOrder } from "../utils/api";

export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart();
  const [form, setForm] = useState({ firstName: "", lastName: "", address: "" });
  const [loading, setLoading] = useState(false);
  const { show } = useToast();
  const navigate = useNavigate();

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handlePlaceOrder = async () => {
    if (!form.firstName || !form.lastName || !form.address) {
      show("Please fill all required fields", "error");
      return;
    }
    if (cart.items.length === 0) {
      show("Your cart is empty", "error");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        user: form,
        items: cart.items,
        total,
      };
      const res = await placeOrder(payload);
      if (res?.success) {
        show("Order placed successfully");
        clearCart();
        navigate("/success");
      } else {
        show("Failed to place order", "error");
      }
    } catch (err) {
      console.error(err);
      show("Server error when placing order", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <section>
        <h2 className="text-xl font-bold mb-4">Your Cart</h2>
        {cart.items.length === 0 ? (
          <div className="text-gray-500">Your cart is empty. Please Add products to check out.</div>
        ) : (
          <div className="flex flex-col gap-4">
            {cart.items.map((it) => (
              <CartItem
                key={it.id}
                item={it}
                onRemove={removeFromCart}
                onUpdate={(id, qty) => updateQty(id, qty)}
              />
            ))}
          </div>
        )}
      </section>
      {cart.items.length > 0  &&
      <aside className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="font-bold text-xl text-slate-800 ">Checkout Form</h3>

        <div className="mt-4 space-y-3">
          <FormInput label="First name" name="firstName" value={form.firstName} onChange={onChange} required />
          <FormInput label="Last name" name="lastName" value={form.lastName} onChange={onChange} required />
          <label className="block">
            <div className="text-sm font-medium mb-1">Address <span className="text-red-500">*</span></div>
            <textarea name="address" value={form.address} onChange={onChange} className="w-full bg-slate-50 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          </label>
        </div>

        <div className="mt-6 border-t pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="text-gray-600">Total</div>
            <div className="text-lg font-bold">₹{total}</div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Placing order..." : "Place Order"}
          </button>
        </div>
      </aside>}
    </div>
  );
}
