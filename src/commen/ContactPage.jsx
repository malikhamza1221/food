import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="min-h-screen bg-[#00C86F]/10 text-black py-20 sm:py-24 px-4 sm:px-6 lg:px-12 overflow-x-hidden">
      {/* 🏷️ Page Header */}
      <div
        className="text-center mb-14 sm:mb-20 max-w-2xl mx-auto px-2"
        data-aos="fade-down"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3 leading-snug">
          Get in <span className="text-[#00C86F]">Touch</span>
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Have questions, feedback, or partnership ideas? We’d love to hear from you.
        </p>
      </div>

      {/* 📞 Contact Container */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 overflow-hidden">
        {/* Left Info Section */}
        <div
          className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-gray-200 space-y-8 overflow-hidden"
          data-aos="fade-right"
        >
          <div className="flex items-start sm:items-center gap-4">
            <Mail className="text-[#00C86F] min-w-6" size={26} />
            <div>
              <h3 className="font-semibold text-lg sm:text-xl">Email</h3>
              <p className="text-gray-600 text-sm sm:text-base wrap-break-words">
                support@foodzone.com
              </p>
            </div>
          </div>

          <div className="flex items-start sm:items-center gap-4">
            <Phone className="text-[#00C86F]" size={26} />
            <div>
              <h3 className="font-semibold text-lg sm:text-xl">Phone</h3>
              <p className="text-gray-600 text-sm sm:text-base">+92 300 1234567</p>
            </div>
          </div>

          <div className="flex items-start sm:items-center gap-4">
            <MapPin className="text-[#00C86F]" size={26} />
            <div>
              <h3 className="font-semibold text-lg sm:text-xl">Location</h3>
              <p className="text-gray-600 text-sm sm:text-base">
                Street #12, Model Town, Lahore, Pakistan
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-lg mb-2 text-[#00C86F]">
              Working Hours
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Mon – Sat: 9:00 AM – 10:00 PM
            </p>
            <p className="text-gray-600 text-sm sm:text-base">Sunday: Closed</p>
          </div>
        </div>

        {/* Right Form Section */}
        <div
          className="bg-white rounded-2xl p-6 sm:p-8 shadow-md border border-gray-200 overflow-hidden"
          data-aos="fade-left"
        >
          <h2 className="text-2xl font-bold mb-6 text-[#00C86F]">
            Send Us a Message
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Message sent successfully ✅");
            }}
            className="space-y-4"
          >
            <div>
              <label className="block mb-1 text-sm font-medium">Your Name</label>
              <input
                required
                type="text"
                placeholder="Enter your name"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00C86F]"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Email Address</label>
              <input
                required
                type="email"
                placeholder="your@email.com"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00C86F]"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Message</label>
              <textarea
                required
                rows="4"
                placeholder="Write your message here..."
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00C86F] resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#00C86F] text-white py-3 rounded-md font-semibold hover:bg-[#00b866] transition-all duration-200"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
