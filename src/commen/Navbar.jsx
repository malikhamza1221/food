import React, { useState, useEffect } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useCart } from "../context/CartContext";
import CartDrawer from "../context/CartDrawer"; // ✅ make sure this path is correct

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartItems } = useCart();
  const count = cartItems.length;

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Popular", path: "/popular" },
    { name: "Menu", path: "/menu" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav
        className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200"
        data-aos="fade-down"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 text-black">
          {/* 🍽 Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wide">
            Food<span className="text-[#00C86F]">Zone</span>
          </Link>

          {/* 🧭 Links */}
          <ul className="hidden md:flex items-center gap-8 font-medium">
            {links.map((link, i) => (
              <li key={i}>
                <Link
                  to={link.path}
                  className="hover:text-[#00C86F] transition duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* 🔘 Right Section */}
          <div className="flex items-center gap-4">
            {/* Login / Signup */}
            <div className="hidden sm:flex items-center gap-3">
              <Link
                to="/login"
                className="px-4 py-1.5 rounded-md border border-[#00C86F] text-[#00C86F] font-medium hover:bg-[#00C86F] hover:text-white transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-1.5 rounded-md bg-[#00C86F] text-white font-medium hover:bg-[#00a85e] transition"
              >
                Signup
              </Link>
            </div>

            {/* 🛒 Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-md hover:bg-gray-100 transition"
            >
              <ShoppingCart size={20} />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#00C86F] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            {/* ☰ Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen((s) => !s)}
              className="md:hidden p-2 rounded-md"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* 📱 Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4">
            <div className="flex flex-col items-center gap-3">
              {links.map((l, idx) => (
                <Link
                  key={idx}
                  to={l.path}
                  onClick={() => setMenuOpen(false)}
                  className="py-2 px-4 w-full text-center hover:bg-gray-50"
                >
                  {l.name}
                </Link>
              ))}

              {/* Login/Signup (mobile) */}
              <div className="flex gap-3 mt-3">
                <Link
                  to="/login"
                  className="px-4 py-1.5 rounded-md border border-[#00C86F] text-[#00C86F] font-medium hover:bg-[#00C86F] hover:text-white transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-1.5 rounded-md bg-[#00C86F] text-white font-medium hover:bg-[#00a85e] transition"
                >
                  Signup
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* 🧾 Cart Drawer (opens from right) */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
