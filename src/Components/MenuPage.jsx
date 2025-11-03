import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useCart } from "../context/CartContext";
import { Search } from "lucide-react";

const sampleMenu = [
  { id: "m1", name: "Grilled Chicken Bowl", price: 25, img: "food24.jpg", desc: "Juicy grilled chicken with rice.", category: "Chicken" },
  { id: "m2", name: "Cheese Burger", price: 18.5, img: "food25.jpg", desc: "Classic cheeseburger with fries.", category: "Burger" },
  { id: "m3", name: "Deluxe Pizza", price: 22, img: "food26.jpg", desc: "Loaded pizza with cheese & veggies.", category: "Pizza" },
  { id: "m4", name: "Spicy Noodles", price: 15, img: "food27.jpg", desc: "Wok-fried noodles with spices.", category: "Noodles" },
  { id: "m5", name: "Beef Steak", price: 28, img: "food4.jpg", desc: "Tender grilled beef steak with sauce.", category: "Steak" },
  { id: "m6", name: "Caesar Salad", price: 14, img: "food5.jpg", desc: "Fresh greens with Caesar dressing.", category: "Salad" },
  { id: "m7", name: "Margherita Pizza", price: 20, img: "food6.jpg", desc: "Classic pizza with tomato & mozzarella.", category: "Pizza" },
  { id: "m8", name: "Chicken Biryani", price: 17, img: "food7.jpg", desc: "Aromatic rice with spiced chicken.", category: "Rice" },
  { id: "m9", name: "Fish Tacos", price: 19, img: "food8.jpg", desc: "Crispy fish tacos with fresh salsa.", category: "Seafood" },
  { id: "m10", name: "Veggie Wrap", price: 13, img: "food9.jpg", desc: "Healthy wrap filled with fresh veggies.", category: "Wraps" },
  { id: "m11", name: "Pasta Alfredo", price: 21, img: "food10.jpg", desc: "Creamy Alfredo pasta with mushrooms.", category: "Pasta" },
  { id: "m12", name: "BBQ Ribs", price: 30, img: "food11.jpg", desc: "Smoky barbecue ribs with sauce.", category: "BBQ" },
  { id: "m13", name: "Sushi Platter", price: 32, img: "food12.jpg", desc: "Assorted fresh sushi rolls.", category: "Seafood" },
  { id: "m14", name: "Fried Rice", price: 16, img: "food13.jpg", desc: "Fried rice with vegetables and egg.", category: "Rice" },
  { id: "m15", name: "Tandoori Chicken", price: 24, img: "food14.jpg", desc: "Spicy roasted chicken with yogurt.", category: "Chicken" },
  { id: "m16", name: "Club Sandwich", price: 15, img: "food15.jpg", desc: "Triple-layer sandwich with fries.", category: "Sandwich" },
  { id: "m17", name: "Chocolate Brownie", price: 10, img: "food16.jpg", desc: "Rich chocolate brownie dessert.", category: "Dessert" },
  { id: "m18", name: "Lamb Chops", price: 29, img: "food17.jpg", desc: "Grilled lamb chops with herbs.", category: "Steak" },
  { id: "m19", name: "Shrimp Curry", price: 27, img: "food18.jpg", desc: "Spicy shrimp curry with coconut.", category: "Seafood" },
  { id: "m20", name: "Greek Salad", price: 13.5, img: "food19.jpg", desc: "Feta cheese, olives, and fresh veggies.", category: "Salad" },
  { id: "m21", name: "Mango Smoothie", price: 9, img: "food20.jpg", desc: "Refreshing mango fruit smoothie.", category: "Drinks" },
  { id: "m22", name: "Chicken Shawarma", price: 14, img: "food21.jpg", desc: "Middle Eastern wrap with garlic sauce.", category: "Wraps" },
  { id: "m23", name: "Pepperoni Pizza", price: 23, img: "food22.jpg", desc: "Pizza topped with spicy pepperoni.", category: "Pizza" },
  { id: "m24", name: "French Fries", price: 8, img: "food23.jpg", desc: "Crispy golden fries with ketchup.", category: "Snacks" },
];


export default function MenuPage() {
  const { addItem } = useCart();
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const categories = ["All", ...new Set(sampleMenu.map((item) => item.category))];

  const filteredMenu = sampleMenu.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === "All" || item.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="bg-linear-to-br from-gray-50 to-white text-gray-900 min-h-screen pt-24 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
          <div data-aos="fade-right">
            <h2 className="text-4xl font-bold tracking-tight text-gray-900">
              Explore Our <span className="text-[#00C86F]">Delicious Menu</span>
            </h2>
            <p className="text-gray-600 mt-2 text-lg">
              Taste the best dishes made with passion and perfection.
            </p>
          </div>

          {/* Search & Filter */}
          <div
            data-aos="fade-left"
            className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto"
          >
            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search food..."
                className="w-full border border-gray-200 rounded-xl py-2.5 pl-10 pr-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00C86F] transition"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <select
              className="border border-gray-200 rounded-xl py-2.5 px-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00C86F] transition"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredMenu.map((m) => (
            <div
              key={m.id}
              data-aos="zoom-in-up"
              className="group bg-white border border-gray-100 rounded-3xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300"
            >
              <div className="relative">
                <img
                  src={m.img}
                  alt={m.name}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-[#00C86F] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow">
                  {m.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800">{m.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{m.desc}</p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-lg font-bold text-[#00C86F]">
                    ${m.price.toFixed(2)}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => addItem({ ...m }, 1)}
                      className="bg-[#00C86F] text-white px-4 py-2 rounded-lg hover:bg-[#00a85e] transition font-medium shadow-sm"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => setSelectedItem(m)}
                      className="border border-gray-300 px-3 py-2 rounded-lg text-sm hover:bg-gray-50 transition"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredMenu.length === 0 && (
            <p className="col-span-full text-center text-gray-500 mt-10">
              No items match your search.
            </p>
          )}
        </div>
      </div>

      {/* View Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 backdrop-blur-sm">
          <div
            data-aos="zoom-in"
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 relative"
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-4 text-gray-600 hover:text-red-600 text-3xl leading-none"
            >
              ×
            </button>

            <img
              src={selectedItem.img}
              alt={selectedItem.name}
              className="w-full h-64 object-cover rounded-2xl mb-5"
            />
            <h2 className="text-2xl font-bold text-gray-800">{selectedItem.name}</h2>
            <p className="text-gray-600 mt-2">{selectedItem.desc}</p>
            <p className="text-xl font-semibold text-[#00C86F] mt-4">
              ${selectedItem.price.toFixed(2)}
            </p>
            <button
              onClick={() => {
                addItem(selectedItem, 1);
                setSelectedItem(null);
              }}
              className="mt-5 w-full bg-[#00C86F] text-white py-2.5 rounded-xl hover:bg-[#00a85e] transition font-medium shadow-md"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
