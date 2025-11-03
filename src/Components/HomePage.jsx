import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Coffee,
  Drumstick,
  Pizza,
  Sandwich,
  CupSoda,
  Utensils,
  Star,
  Smartphone,
  Truck,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";

const HomePage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const categories = [
    { icon: <CupSoda size={26} />, name: "Combo" },
    { icon: <Pizza size={26} />, name: "Pizza" },
    { icon: <Sandwich size={26} />, name: "Burger" },
    { icon: <Drumstick size={26} />, name: "Chicken" },
    { icon: <Utensils size={26} />, name: "Dinner" },
    { icon: <Coffee size={26} />, name: "Coffee" },
  ];

  const features = [
    { title: "Fast Delivery", icon: "🚚" },
    { title: "Fresh Food", icon: "🥗" },
    { title: "Top Quality", icon: "⭐" },
    { title: "24/7 Support", icon: "📞" },
  ];

  const popularFoods = [
    { name: "Deluxe Pizza", img: "food3.jpg", rating: "4.9", price: "$22" },
    { name: "Grilled Chicken", img: "food1.jpg", rating: "4.8", price: "$25" },
    { name: "Cheese Burger", img: "food2.jpg", rating: "4.7", price: "$18" },
  ];

  const testimonials = [
    {
      name: "Malik Hamza",
      feedback:
        "Absolutely love the food! Fresh, hot, and delivered on time every time!",
      img: "hamza.jpg",
    },
    {
      name: "Ahmed Ali",
      feedback:
        "Best pizza I’ve ever had! The crust was crispy and the cheese was perfect.",
      img: "user2.jpg",
    },
    {
      name: "Emily Johnson",
      feedback:
        "I’m addicted to their chicken bowls. So flavorful and healthy!",
      img: "user1.jpg",
    },
  ];

  return (
    <section className="bg-white text-gray-800 overflow-hidden">
      {/* 🌟 Hero Section */}
      <div className="relative bg-linear-to-br from-green-50 to-white pt-28 pb-20">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-12 gap-12">

          {/* Left Content */}
          <div
            data-aos="fade-right"
            className="flex-1 space-y-6 text-center md:text-left"
          >
            <h4 className="text-green-600 font-semibold text-lg">
              Welcome Foodies
            </h4>
            <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Different Spices For <br />
              <span className="text-green-600">Different Tastes </span>
            </h1>
            <p className="text-gray-500 max-w-md mx-auto md:mx-0 text-base leading-relaxed">
              Taste the world on your plate! Enjoy fresh, organic, and flavorful
              meals — crafted with love and delivered fast to your doorstep.
            </p>

            <div className="flex justify-center md:justify-start gap-3 pt-2">
             <Link
             to="/menu"
             
             >
             
              <button className="bg-green-600 text-white px-6 py-3 rounded-md shadow-lg hover:bg-green-700 transition duration-300">
                Order Now
              </button>
             
             </Link>
              <Link
              to="/menu"
              >
              <button className="border border-green-600 text-green-600 px-6 py-3 rounded-md hover:bg-green-50 transition duration-300">
                Explore Menu
              </button>
              
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div
            data-aos="fade-left"
            className="flex-1 flex justify-center relative"
          >
            <div className="relative">
              <img
                src="food1.jpg"
                alt="Delicious Food"
                className="w-[90%] md:w-[420px] rounded-full object-cover shadow-2xl border-4 border-white"
              />
              <img
                src="food2.jpg"
                alt="Side Dish"
                className="absolute -bottom-10 -left-10 w-[150px] h-[150px] rounded-full border-4 border-white object-cover shadow-md hidden md:block"
              />
              <div className="absolute top-3 right-6 bg-white shadow-lg rounded-full px-4 py-2 text-green-600 font-semibold text-sm flex items-center gap-1">
                ⭐ 4.9 Rating
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🍕 Categories Section */}
      <div
        data-aos="fade-up"
        className="max-w-6xl mx-auto mt-16 px-4 flex flex-wrap justify-center gap-6"
      >
        {categories.map((cat, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 shadow-sm hover:shadow-lg w-[120px] h-[120px] flex flex-col items-center justify-center rounded-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="text-green-600">{cat.icon}</div>
            <h3 className="text-sm font-semibold mt-2">{cat.name}</h3>
          </div>
        ))}
      </div>

      {/* 🍴 Why Choose Us */}
      <div
        data-aos="fade-up"
        className="mt-24 bg-gray-50 py-16 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-12"
      >
        <div className="flex-1 flex justify-center">
          <img
            src="food2.jpg"
            alt="Delicious Dish"
            className="w-[80%] md:w-[360px] rounded-full object-cover shadow-md"
          />
        </div>

        <div className="flex-1 space-y-5 text-center md:text-left">
          <h4 className="text-green-600 font-semibold">Why Choose Us?</h4>
          <h2 className="text-4xl font-bold leading-tight">
            What Makes Our Food <span className="text-green-600">Delicious?</span>
          </h2>
          <p className="text-gray-500 leading-relaxed max-w-md mx-auto md:mx-0">
            Every dish is crafted with love, using high-quality ingredients and
            traditional recipes to bring you unforgettable flavors — every bite
            tells a story.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl py-5 flex flex-col items-center justify-center hover:-translate-y-1 hover:shadow-md transition duration-300"
              >
                <span className="text-2xl">{f.icon}</span>
                <span className="text-sm font-semibold mt-2">{f.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🥘 Popular Dishes */}
      <div className="max-w-6xl mx-auto py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-10 text-green-600">
          Our Popular Dishes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {popularFoods.map((food, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
            >
              <img
                src={food.img}
                alt={food.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-5 text-left">
                <h3 className="text-lg font-semibold">{food.name}</h3>
                <div className="flex justify-between mt-2 text-sm text-gray-500">
                  <span>⭐ {food.rating}</span>
                  <span className="font-semibold text-green-600">
                    {food.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 💬 Testimonials */}
      <div className="bg-green-50 py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-green-600">
          What Our Customers Say
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-lg text-center hover:-translate-y-1 transition duration-300"
            >
              <img
                src={t.img}
                alt={t.name}
                className="w-20 h-20 mx-auto rounded-full object-cover mb-4 border-4 border-green-100"
              />
              <p className="text-gray-600 italic mb-3">“{t.feedback}”</p>
              <h4 className="font-semibold text-green-700">{t.name}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* 📱 Download App */}
      <div className="py-20 px-6 bg-white text-center">
        <h2 className="text-4xl font-bold text-green-600 mb-4">
          Get Our App Now
        </h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8">
          Order faster, track deliveries in real-time, and earn exclusive rewards with our mobile app.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-black text-white px-6 py-3 rounded-lg shadow-md hover:bg-gray-800 flex items-center gap-2">
            <Smartphone size={18} /> Download on Play Store
          </button>
          <button className="bg-gray-800 text-white px-6 py-3 rounded-lg shadow-md hover:bg-black flex items-center gap-2">
            <Smartphone size={18} /> App Store
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomePage;
