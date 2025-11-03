import React, { useState } from "react";
import CartDrawer from "./CartDrawer";
import { ShoppingCart } from "lucide-react";

export default function CartPage() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <section className="min-h-screen bg-gray-50 pt-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto text-center">
        <button
          onClick={() => setIsCartOpen(true)}
          className="bg-[#00C86F] text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#00a85e] transition-all mx-auto"
        >
          <ShoppingCart size={20} />
          Open Cart
        </button>
      </div>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </section>
  );
}
