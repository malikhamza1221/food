import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { CheckCircle, Trash2 } from "lucide-react";

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    alert("✅ Your order has been placed successfully!");
    clearCart();
    navigate("/"); // Go back to homepage after checkout
  };

  return (
    <section className="min-h-screen bg-gray-50 pt-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-[#00C86F] mb-6">
          Checkout 🧾
        </h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center py-10">
            Your cart is empty.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 🛍 Order Summary */}
            <div>
              <h3 className="text-xl font-semibold mb-3">Order Summary</h3>
              <div className="space-y-4 border rounded-lg p-4 bg-gray-50">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-2"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-sm text-gray-500">
                          ${item.price.toFixed(2)} × {item.qty}
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-700">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                ))}
                <div className="flex justify-between font-semibold text-lg pt-3">
                  <span>Total:</span>
                  <span className="text-[#00C86F]">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* 🧍 Customer Details */}
            <div>
              <h3 className="text-xl font-semibold mb-3">Billing Details</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handlePlaceOrder();
                }}
                className="space-y-4"
              >
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00C86F] outline-none"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00C86F] outline-none"
                />
                <input
                  type="text"
                  placeholder="Shipping Address"
                  required
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00C86F] outline-none"
                />
                <input
                  type="text"
                  placeholder="City / State"
                  required
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00C86F] outline-none"
                />
                <input
                  type="text"
                  placeholder="Card Number (demo)"
                  required
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#00C86F] outline-none"
                />

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-[#00C86F] text-white py-3 rounded-lg font-semibold hover:bg-[#00a85e] transition flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={20} /> Place Order
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="flex items-center justify-center gap-2 flex-1 bg-red-100 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-200 transition"
                  >
                    <Trash2 size={20} /> Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
