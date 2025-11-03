import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { CalendarDays, ArrowRight, MessageSquare } from "lucide-react";

export default function BlogPage() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const blogs = [
    {
      id: 1,
      title: "Top 10 Healthy Dishes You Can Cook at Home",
      desc: "Discover delicious and healthy meals you can easily prepare in your kitchen using fresh ingredients.",
      img: "food1.jpg",
      date: "Oct 12, 2025",
      comments: 28,
    },
    {
      id: 2,
      title: "5 Quick Snacks for Busy Evenings",
      desc: "Running late for dinner? Try these super-easy and tasty snack ideas perfect for your busy schedule.",
      img: "food2.jpg",
      date: "Oct 18, 2025",
      comments: 42,
    },
    {
      id: 3,
      title: "Secret of Perfect Street Burgers Revealed!",
      desc: "Learn how to recreate your favorite street-style burger at home with this step-by-step recipe.",
      img: "food4.jpg",
      date: "Oct 25, 2025",
      comments: 57,
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-100 text-black py-24 px-6">
      <div className="max-w-6xl mx-auto text-center mb-16" data-aos="fade-down">
        <h1 className="text-4xl font-extrabold mb-3">
          Our <span className="text-[#00C86F]">Food Blog</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore trending recipes, kitchen secrets, and food inspiration for every taste!
        </p>
      </div>

      {/* 📰 Blog Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {blogs.map((post, index) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-200 hover:shadow-xl transition duration-300 transform hover:-translate-y-2"
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className="relative overflow-hidden group">
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-3 left-3 bg-[#00C86F] text-white px-3 py-1 text-xs font-semibold rounded-md flex items-center gap-1">
                <CalendarDays size={14} />
                {post.date}
              </div>
            </div>

            <div className="p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-xl mb-2 hover:text-[#00C86F] transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{post.desc}</p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <button className="flex items-center gap-1 text-[#00C86F] font-medium hover:gap-2 transition-all">
                  Read More <ArrowRight size={16} />
                </button>
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <MessageSquare size={15} /> {post.comments}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
