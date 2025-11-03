import React from "react";
import { Facebook, Instagram, Twitter, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#f9fafb] text-black py-12 px-6 border-t border-gray-200 ">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* 🍔 Brand */}
        <div>
          <h2 className="text-2xl font-bold text-[#00C86F]">FoodZone</h2>
          <p className="text-gray-600 mt-3">
            Bringing you fresh, delicious meals with fast and safe delivery.
          </p>
        </div>

        {/* 🧭 Quick Links */}
        <div>
          <h3 className="font-semibold mb-3 text-lg">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="hover:text-[#00C86F] cursor-pointer">Home</li>
            <li className="hover:text-[#00C86F] cursor-pointer">About</li>
            <li className="hover:text-[#00C86F] cursor-pointer">Menu</li>
            <li className="hover:text-[#00C86F] cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* 🕓 Hours */}
        <div>
          <h3 className="font-semibold mb-3 text-lg">Opening Hours</h3>
          <p className="text-gray-600">Mon - Sat: 9am - 10pm</p>
          <p className="text-gray-600">Sunday: Closed</p>
        </div>

        {/* 📬 Contact */}
        <div>
          <h3 className="font-semibold mb-3 text-lg">Contact Us</h3>
          <div className="flex items-center gap-2 text-gray-600">
            <Mail size={18} />
            <p>support@foodzone.com</p>
          </div>
          <div className="flex items-center gap-2 text-gray-600 mt-2">
            <Phone size={18} />
            <p>+92 300 1234567</p>
          </div>

          {/* 🌐 Socials */}
          <div className="flex gap-4 mt-5">
            <a href="#" className="hover:text-[#00C86F] transition-all"><Facebook /></a>
            <a href="#" className="hover:text-[#00C86F] transition-all"><Instagram /></a>
            <a href="#" className="hover:text-[#00C86F] transition-all"><Twitter /></a>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-12 border-t border-gray-200 pt-6">
        © {new Date().getFullYear()} Mad with ❤️ by |Malik Hamza|
      </div>
    </footer>
  );
}
