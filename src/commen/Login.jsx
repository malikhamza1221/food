import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#00C86F]/10 mt-12">
      {/* Left Side Image */}
      <div className="flex-1 flex items-center justify-center  p-10">
        <img
          src="login.jpg"
          alt="Login Illustration"
          className="w-full max-w-lg object-contain rounded-2xl shadow-lg"
        />
      </div>

      {/* Right Side Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div
          data-aos="fade-up"
          className="w-full max-w-md bg-white shadow-2xl rounded-3xl p-8"
        >
          <h2 className="text-4xl font-bold text-center text-[#00C86F] mb-2">
            Food<span className="text-gray-900">Zone</span>
          </h2>
          <p className="text-center text-gray-500 mb-8">
            Welcome back! Please log in to your account.
          </p>

          <form className="space-y-6">
            {/* Email Field */}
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

            {/* Password Field */}
            <div className="relative">
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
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

            {/* Remember Me + Forgot Password */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-[#00C86F]" />
                Remember me
              </label>
              <Link to="#" className="text-[#00C86F] hover:underline">
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#00C86F] text-white py-2.5 rounded-lg font-semibold text-lg shadow-md hover:bg-[#00a85e] transition-all duration-200"
            >
              Login
            </button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center text-gray-600 mt-6">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-[#00C86F] font-medium hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
