import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Star } from "lucide-react";

const PopularPage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

const popularFoods = [
  { name: "Grilled Chicken", price: "$25.00", img: "food1.jpg", rating: 4.9 },
  { name: "Cheese Burger", price: "$18.50", img: "food2.jpg", rating: 4.8 },
  { name: "Deluxe Pizza", price: "$22.00", img: "food3.jpg", rating: 4.7 },
  { name: "Spicy Noodles", price: "$15.00", img: "food1.jpg", rating: 4.6 },

  { name: "BBQ Wings", price: "$20.00", img: "food2.jpg", rating: 4.9 },
  { name: "Veggie Sandwich", price: "$14.00", img: "food3.jpg", rating: 4.7 },
  { name: "Beef Steak", price: "$30.00", img: "food1.jpg", rating: 4.8 },
  { name: "Shrimp Fried Rice", price: "$19.00", img: "food2.jpg", rating: 4.7 },


];

  return (
    <section className="bg-gray-50 text-gray-800 py-20 px-6 md:px-12 min-h-screen">
      <div className="max-w-7xl mx-auto text-center space-y-6">
        <h4 className="text-green-600 font-semibold uppercase">Popular Dishes</h4>
        <h2 className="text-4xl font-bold">
          Our Most <span className="text-green-600">Loved Meals</span>
        </h2>

        {/* Grid of Dishes */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-10"
        >
          {popularFoods.map((food, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition hover:-translate-y-1"
            >
              <img
                src={food.img}
                alt={food.name}
                className="w-full h-[180px] object-cover rounded-t-2xl"
              />
              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-lg">{food.name}</h3>
                <p className="text-green-600 font-bold">{food.price}</p>
                <div className="flex items-center justify-center gap-1 text-sm text-gray-500">
                  <Star size={16} className="fill-[#00C86F] text-[#00C86F]" />
                  {food.rating} / 5.0
                </div>
                <button className="w-full bg-green-600 text-white py-2 rounded-md mt-3 hover:bg-green-700 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularPage;
