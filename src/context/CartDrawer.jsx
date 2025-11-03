import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems, increaseQty, decreaseQty, removeItem, clearCart  } = useCart();
  const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="fixed top-0 right-0 w-full sm:w-[400px] h-full bg-white shadow-2xl z-50 flex flex-col rounded-l-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
              <h2 className="text-xl font-bold text-gray-800">Your Cart 🛍️</h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 p-1"
              >
                <X size={22} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cartItems.length === 0 ? (
                <p className="text-center text-gray-500 pt-16">
                  Your cart is empty 🛒
                </p>
              ) : (
                cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    {/* Product Info */}
                    <div className="flex items-center gap-3">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-md border"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-800">
                          {item.name}
                        </h4>
                        <p className="text-gray-500 text-sm">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Quantity Controls + Remove */}
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="p-1 bg-gray-100 rounded-md hover:bg-gray-200"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-gray-700 font-semibold w-5 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="p-1 bg-[#00C86F]/20 text-[#00C86F] rounded-md hover:bg-[#00C86F]/30"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      {/* ❌ Remove Item Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 transition"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Section */}
            {cartItems.length > 0 && (
              <div className="border-t p-6 bg-white shadow-inner rounded-t-2xl">
                <div className="flex justify-between mb-3 text-lg font-semibold">
                  <span>Total:</span>
                  <span className="text-[#00C86F]">${total.toFixed(2)}</span>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3">
                               
<button
  onClick={() => {
    onClose();
    navigate("/checkout");
  }}
  className="w-full bg-[#00C86F] text-white py-3 rounded-lg font-semibold hover:bg-[#00a85e] transition"
>
  Proceed to Checkout
</button> 

                  <button
                    onClick={() => {
                      clearCart();
                      onClose();
                    }}
                    className="w-full bg-red-100 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-200 transition flex items-center justify-center gap-2"
                  >
                    <Trash2 size={18} /> Cancel Order
                  </button>

                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
    
  );
}
