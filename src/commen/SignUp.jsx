import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#00C86F]/10 mt-12">
      {/* Left Side Image */}
      <div className="flex-1 flex items-center justify-center p-10">
        <img
          src="signup.jpg"
          alt="Signup Illustration"
          className="w-full max-w-lg object-contain rounded-2xl shadow-lg"
        />
      </div>

      {/* Right Side Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div
          data-aos="fade-up"
          className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-8"
        >
          <h2 className="text-4xl font-bold text-center text-[#00C86F] mb-1">
            Food<span className="text-gray-900">Zone</span>
          </h2>

          {/* 🔹 Google Signup Button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border border-gray-300 text-gray-700 py-2.5 rounded-lg font-medium mt-4 hover:bg-gray-50 transition"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Sign up with Google
          </button>

          <p className="text-center text-gray-500 mt-4 mb-8">
            or create your account manually
          </p>

          <form className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00C86F] transition"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00C86F] transition"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00C86F] transition"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-gray-500 hover:text-[#00C86F]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" className="accent-[#00C86F]" required />
              <p>
                I agree to the{" "}
                <span className="text-[#00C86F] font-medium hover:underline cursor-pointer">
                  Terms & Conditions
                </span>
              </p>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-[#00C86F] text-white py-2.5 rounded-lg font-semibold text-lg shadow-md hover:bg-[#00a85e] transition-all duration-200"
            >
              Sign Up
            </button>
          </form>

          {/* Login Redirect */}
          <p className="text-center text-gray-600 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#00C86F] font-medium hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
