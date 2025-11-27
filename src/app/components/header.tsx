"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Menu, X, User, LogOut, Settings, ShoppingCart } from "lucide-react";
import { useCart } from "../context/cart_context";
import Navbar from "./navbar";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const cartRef = useRef<HTMLDivElement>(null);
  const { cart, removeFromCart, clearCart } = useCart();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) {
        setCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const totalItems = cart.reduce((sum, p) => sum + (p.quantity ?? 1), 0);

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* LEFT: LOGO */}
        <Link href="/" className="nav-left logo-link">
          <div className="logo-icon">🛍️</div>
          <h1 className="logo-text">Fake API Store</h1>
        </Link>

        {/* CENTER NAVIGATION */}
        <Navbar />

        {/* RIGHT: CART + PROFILE */}
        <div className="nav-right">
          {/* 🛒 Cart Button */}
          <div className="cart-section" ref={cartRef}>
            <div className="cart-icon" onClick={() => setCartOpen(!cartOpen)}>
              <ShoppingCart size={24} />
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </div>

            {/* Cart Dropdown */}
            {cartOpen && (
              <div className="cart-dropdown">
              <h4>Shopping Cart</h4>
              {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
              ) : (
                <ul>
                  {cart.map((p) => (
                    <li key={p.id}>
                      <Image src={p.image} alt={p.title} width={30} height={30} />
                      <span>{p.title}</span>
                      <span>x{p.quantity}</span>
                      <button onClick={() => removeFromCart(p.id)}>🗑️</button>
                    </li>
                  ))}
                </ul>
              )}
              {cart.length > 0 && (
                <>
                  <Link href="/checkout" className="checkout-btn">
                    Go Checkout
                  </Link>
                  <button className="clear-btn" onClick={clearCart}>
                    Clear Cart
                  </button>
                </>
              )}
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="profile-section" ref={profileRef}>
            <button
              className="profile-btn"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-label="Profile"
            >
              <Image src="/profile.png" alt="Profile" width={28} height={28} />
            </button>

            {profileOpen && (
              <div className="profile-dropdown">
                <Link href="/profile" className="dropdown-item">
                  <User size={16} /> Profile
                </Link>
                <Link href="/settings" className="dropdown-item">
                  <Settings size={16} /> Settings
                </Link>
                <hr />
                <Link href="/logout" className="dropdown-item logout">
                  <LogOut size={16} /> Logout
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <Navbar isMobile={true} onLinkClick={() => setMenuOpen(false)} />
      )}
    </header>
  );
}
