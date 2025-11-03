import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./commen/Navbar";
import HomePage from "./Components/HomePage";
import AboutPage from "./Components/AboutPage";
import PopularPage from "./Components/PopularPage";
import { CartProvider } from "./context/CartContext";
import MenuPage from "./Components/MenuPage";
import BlogPage from "./Components/BlogPage";
import ContactPage from "./commen/ContactPage";
import Footer from "./commen/Footer";
import LandingPage from "./commen/LandingPage";
import Login from "./commen/Login";
import Signup from "./commen/SignUp";
import CartPage from "./context/CartPage";
import CartDrawer from "./context/CartDrawer";
import CheckoutPage from "./Components/CheckoutPage";



export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/popular" element={<PopularPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/cartdrawer" element={<CartDrawer />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
