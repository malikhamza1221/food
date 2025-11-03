import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Smile,
  HeartHandshake,
  Leaf,
  Clock,
  ChefHat,
  Star,
  Heart,
  Users,
  Globe,
} from "lucide-react";

const AboutPage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const highlights = [
    {
      icon: <HeartHandshake size={32} className="text-green-600" />,
      title: "Trusted by Thousands",
      desc: "We’ve served over 50,000 happy customers worldwide with love.",
    },
    {
      icon: <Leaf size={32} className="text-green-600" />,
      title: "Fresh & Organic",
      desc: "Every ingredient is freshly sourced and 100% organic — no compromise.",
    },
    {
      icon: <Smile size={32} className="text-green-600" />,
      title: "Customer Satisfaction",
      desc: "We believe in smiles with every bite you take.",
    },
    {
      icon: <Clock size={32} className="text-green-600" />,
      title: "Quick Service",
      desc: "Fast, friendly, and always on time — that’s our promise.",
    },
  ];

  const chefs = [
    { name: "Chef Adeel Khan", role: "Head Chef", img: "chef1.jpg" },
    { name: "Chef Maria Lopez", role: "Pastry Expert", img: "chef2.jpg" },
    { name: "Chef Liam Brooks", role: "Sous Chef", img: "chef3.jpg" },
  ];

  const stats = [
    { icon: <Users size={28} />, value: "50K+", label: "Happy Customers" },
    { icon: <ChefHat size={28} />, value: "20+", label: "Expert Chefs" },
    { icon: <Globe size={28} />, value: "10+", label: "Global Locations" },
    { icon: <Star size={28} />, value: "4.9", label: "Average Rating" },
  ];

  return (
    <section className="bg-linear-to-b from-white to-green-50 text-gray-800 overflow-hidden">
      {/* 🔹 Main About Section */}
      <div className="max-w-7xl mx-auto py-20 px-6 flex flex-col md:flex-row items-center gap-12">
        {/* 🥗 Left Image */}
        <div data-aos="fade-right" className="flex-1 flex justify-center relative">
          <img
            src="food3.jpg"
            alt="About Our Food"
            className="w-full max-w-[450px] rounded-3xl shadow-2xl object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute -bottom-6 -left-6 bg-white shadow-md rounded-2xl px-5 py-3">
            <p className="text-green-600 font-semibold text-lg flex items-center gap-2">
              <Star size={18} /> 4.9 Rated by Customers
            </p>
          </div>
        </div>

        {/* 📝 Right Content */}
        <div data-aos="fade-left" className="flex-1 space-y-6 text-center md:text-left">
          <h4 className="text-green-600 font-semibold uppercase tracking-wide">
            About Us
          </h4>
          <h2 className="text-4xl lg:text-5xl font-extrabold leading-snug">
            We Cook with <span className="text-green-600">Passion & Love</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            At <strong>Foodies</strong>, we craft fresh, flavorful meals inspired by global cuisines.
            From the first chop to the final garnish, every dish is made with love, creativity,
            and a touch of perfection to bring smiles to your table.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
            {highlights.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white shadow-sm hover:shadow-lg p-5 rounded-2xl border border-gray-100 hover:-translate-y-1 hover:bg-green-50 transition-all duration-300"
              >
                <div className="shrink-0">{item.icon}</div>
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-sm sm:text-base">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🌍 Mission Section */}
      <div
        data-aos="fade-up"
        className="bg-white py-20 px-6 text-center shadow-inner"
      >
        <h3 className="text-green-600 font-semibold text-lg uppercase">
          Our Mission & Values
        </h3>
        <h2 className="text-4xl font-bold mb-6">
          Serving Happiness Through <span className="text-green-600">Good Food</span>
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
          Our mission is to redefine your dining experience by offering healthy, tasty,
          and freshly prepared food that nourishes your soul. We value sustainability,
          integrity, and community — ensuring every meal we serve creates a positive impact.
        </p>
      </div>

      {/* 👨‍🍳 Meet Our Chefs */}
      <div
        data-aos="fade-up"
        className="max-w-7xl mx-auto py-24 px-6 text-center"
      >
        <h3 className="text-green-600 font-semibold text-lg uppercase">
          Meet Our Team
        </h3>
        <h2 className="text-4xl font-bold mb-12">
          Our <span className="text-green-600">Master Chefs</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {chefs.map((chef, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl overflow-hidden transition-transform hover:-translate-y-2 duration-500"
            >
              <img
                src={chef.img}
                alt={chef.name}
                className="w-full h-72 object-cover"
              />
              <div className="p-5">
                <h4 className="font-semibold text-lg text-gray-800">
                  {chef.name}
                </h4>
                <p className="text-green-600 text-sm font-medium">
                  {chef.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📊 Stats Section */}
      <div className="bg-green-600 text-white py-20 px-6">
        <div
          data-aos="fade-up"
          className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-3 hover:scale-105 transition-transform duration-300"
            >
              <div className="bg-white/20 p-4 rounded-full">{stat.icon}</div>
              <h3 className="text-3xl font-bold">{stat.value}</h3>
              <p className="text-sm font-medium opacity-90">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ❤️ Call to Action */}
      <div
        data-aos="zoom-in"
        className="text-center py-24 bg-linear-to-r from-green-50 to-white"
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-6">
          Join the <span className="text-green-600">Foodies Family</span>
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          Be part of our growing community of food lovers who believe in taste,
          health, and happiness. Let’s make every meal a celebration together.
        </p>
        <button className="bg-green-600 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-green-700 transition-all duration-300">
          Join Now
        </button>
      </div>
    </section>
  );
};

export default AboutPage;
