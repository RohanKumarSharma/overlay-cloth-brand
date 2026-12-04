"use client";

import Link from "next/link";
import {
  ShoppingCart,
  User,
  Store,
  ChevronDown,
  LogOut,
  UserCircle,
  Menu,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [account, setAccount] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // ==========================================
  // GET CURRENT USER
  // ==========================================

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me", {
        credentials: "include",
        cache: "no-store",
      });

      if (!res.ok) {
        setAccount(null);
        return;
      }

      const data = await res.json();

      if (data.success && data.user) {
        setAccount(data.user);
      } else {
        setAccount(null);
      }
    } catch (error) {
      console.log("Navbar Auth Error:", error);
      setAccount(null);
    } finally {
      setCheckingAuth(false);
    }
  };

  // ==========================================
  // INITIAL AUTH CHECK
  // ==========================================

  useEffect(() => {
    checkAuth();
  }, []);

  // ==========================================
  // PROFILE UPDATE
  // ==========================================

  useEffect(() => {
    const handleUserUpdated = () => {
      checkAuth();
    };

    window.addEventListener("userUpdated", handleUserUpdated);

    return () => {
      window.removeEventListener("userUpdated", handleUserUpdated);
    };
  }, []);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.log("Logout Error:", error);
    }

    setAccount(null);
    setDropdownOpen(false);
    setMobileOpen(false);

    window.location.href = "/";
  };

  // ==========================================
  // CLOSE MENUS
  // ==========================================

  const closeMenus = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white text-black border-b border-black/10">
      {/* ================================
          MAIN NAVBAR
      ================================= */}

      <div className="max-w-[1500px] mx-auto px-5 md:px-8">
        <div className="relative h-[68px] md:h-[78px] flex items-center">
          {/* =================================
              LEFT SIDE
          ================================= */}

          <div className="flex-1 flex items-center min-w-0">
            {/* MOBILE MENU */}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 transition"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* DESKTOP NAV */}

            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className="group relative py-2 text-sm font-medium tracking-wide"
              >
                Home
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full" />
              </Link>

              <Link
                href="/products"
                className="group relative py-2 text-sm font-medium tracking-wide"
              >
                Shop
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full" />
              </Link>

              <Link
                href="/products?category=men"
                className="group relative py-2 text-sm font-medium tracking-wide"
              >
                Men
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full" />
              </Link>

              <Link
                href="/products?category=women"
                className="group relative py-2 text-sm font-medium tracking-wide"
              >
                Women
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-black transition-all duration-300 group-hover:w-full" />
              </Link>
            </div>
          </div>

          {/* =================================
              CENTER LOGO
          ================================= */}

          <Link
            href="/"
            className="
    shrink-0
    text-[20px]
    sm:text-2xl
    md:text-3xl
    font-black
    tracking-[0.16em]
    md:tracking-[0.22em]
    whitespace-nowrap
    hover:opacity-70
    transition
    mx-2
    md:absolute
    md:left-1/2
    md:-translate-x-1/2
  "
          >
            OVERLAYS
          </Link>

          {/* =================================
              RIGHT SIDE
          ================================= */}

          <div className="flex-1 flex items-center justify-end gap-1 sm:gap-2 md:gap-5 min-w-0">
            {/* ACCOUNT */}

            {!checkingAuth && (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="
                    flex
                    items-center
                    gap-2
                    px-2
                    md:px-3
                    py-2
                    rounded-full
                    hover:bg-black/5
                    transition
                  "
                >
                  {/* ICON */}

                  <div
                    className="
                    w-9
                    h-9
                    rounded-full
                    border
                    border-black/10
                    flex
                    items-center
                    justify-center
                  "
                  >
                    {account?.role === "seller" ? (
                      <Store size={18} />
                    ) : (
                      <User size={18} />
                    )}
                  </div>

                  {/* NAME */}

                  <span className="hidden lg:block text-sm font-medium max-w-[130px] truncate">
                    {account
                      ? account.name ||
                        (account.role === "seller" ? "Seller" : "My Account")
                      : "Login"}
                  </span>

                  <ChevronDown
                    size={15}
                    className={`hidden sm:block transition-transform duration-300 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* =================================
                    ACCOUNT DROPDOWN
                ================================= */}

                {dropdownOpen && (
                  <div
                    className="
                      absolute
                      right-0
                      top-[58px]
                      w-[290px]
                      bg-white
                      border
                      border-black/10
                      rounded-2xl
                      shadow-[0_20px_60px_rgba(0,0,0,0.15)]
                      overflow-hidden
                    "
                  >
                    {/* =========================
                        NOT LOGGED IN
                    ========================= */}

                    {!account && (
                      <>
                        <div className="px-5 py-5 bg-gray-50 border-b">
                          <p className="font-semibold">Welcome to Overlays</p>

                          <p className="text-xs text-gray-500 mt-1">
                            Choose your account
                          </p>
                        </div>

                        <Link
                          href="/login"
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition"
                        >
                          <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center">
                            <User size={17} />
                          </div>

                          <div>
                            <p className="font-medium text-sm">User Login</p>

                            <p className="text-xs text-gray-500">
                              Login with phone & OTP
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/seller/login"
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-5 py-4 border-t hover:bg-gray-50 transition"
                        >
                          <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                            <Store size={17} />
                          </div>

                          <div>
                            <p className="font-medium text-sm">Seller Login</p>

                            <p className="text-xs text-gray-500">
                              Manage your store
                            </p>
                          </div>
                        </Link>
                      </>
                    )}

                    {/* =========================
                        CUSTOMER
                    ========================= */}

                    {account?.role === "user" && (
                      <>
                        {/* USER INFO */}

                        <div className="px-5 py-5 bg-gray-50 border-b">
                          <div className="flex items-center gap-3">
                            <div
                              className="
                              w-11
                              h-11
                              rounded-full
                              bg-black
                              text-white
                              flex
                              items-center
                              justify-center
                            "
                            >
                              <User size={19} />
                            </div>

                            <div className="min-w-0">
                              <p className="font-semibold truncate">
                                {account.name || "My Account"}
                              </p>

                              <p className="text-xs text-gray-500 truncate mt-1">
                                {account.phone}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* PROFILE */}

                        <Link
                          href="/profile"
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition"
                        >
                          <UserCircle size={19} />

                          <div>
                            <p className="font-medium text-sm">My Profile</p>

                            <p className="text-xs text-gray-500">
                              Manage your account
                            </p>
                          </div>
                        </Link>

                        {/* ORDERS */}

                        <Link
                          href="/orders"
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition"
                        >
                          <span className="text-lg">📦</span>

                          <div>
                            <p className="font-medium text-sm">My Orders</p>

                            <p className="text-xs text-gray-500">
                              Track your orders
                            </p>
                          </div>
                        </Link>

                        {/* WISHLIST */}

                        <Link
                          href="/wishlist"
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition"
                        >
                          <span className="text-lg">❤️</span>

                          <div>
                            <p className="font-medium text-sm">Wishlist</p>

                            <p className="text-xs text-gray-500">
                              Your saved products
                            </p>
                          </div>
                        </Link>

                        {/* LOGOUT */}

                        <button
                          onClick={handleLogout}
                          className="
                            w-full
                            flex
                            items-center
                            gap-3
                            px-5
                            py-4
                            border-t
                            text-left
                            text-red-600
                            hover:bg-red-50
                            transition
                          "
                        >
                          <LogOut size={19} />

                          <div>
                            <p className="font-medium text-sm">Logout</p>

                            <p className="text-xs text-red-400">
                              Sign out of your account
                            </p>
                          </div>
                        </button>
                      </>
                    )}

                    {/* =========================
                        SELLER
                    ========================= */}

                    {account?.role === "seller" && (
                      <>
                        <div className="px-5 py-5 bg-gray-50 border-b">
                          <div className="flex items-center gap-3">
                            <div
                              className="
                              w-11
                              h-11
                              rounded-full
                              bg-black
                              text-white
                              flex
                              items-center
                              justify-center
                            "
                            >
                              <Store size={19} />
                            </div>

                            <div>
                              <p className="font-semibold">
                                {account.name || "Seller"}
                              </p>

                              <p className="text-xs text-gray-500 mt-1">
                                Seller Account
                              </p>
                            </div>
                          </div>
                        </div>

                        <Link
                          href="/seller"
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition"
                        >
                          <Store size={19} />

                          <div>
                            <p className="font-medium text-sm">
                              Seller Dashboard
                            </p>

                            <p className="text-xs text-gray-500">
                              Manage your store
                            </p>
                          </div>
                        </Link>

                        <button
                          onClick={handleLogout}
                          className="
                            w-full
                            flex
                            items-center
                            gap-3
                            px-5
                            py-4
                            border-t
                            text-left
                            text-red-600
                            hover:bg-red-50
                            transition
                          "
                        >
                          <LogOut size={19} />

                          <div>
                            <p className="font-medium text-sm">Logout</p>

                            <p className="text-xs text-red-400">
                              Sign out of your account
                            </p>
                          </div>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* CART */}

            <Link
              href="/cart"
              className="
                w-10
                h-10
                rounded-full
                flex
                items-center
                justify-center
                hover:bg-black/5
                transition
              "
              aria-label="Shopping Cart"
            >
              <ShoppingCart size={21} />
            </Link>
          </div>
        </div>
      </div>

      {/* =================================
          MOBILE MENU
      ================================= */}

      {mobileOpen && (
        <div className="md:hidden border-t border-black/10 bg-white">
          <div className="px-5 py-5 space-y-1">
            <Link
              href="/"
              onClick={closeMenus}
              className="block px-4 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Home
            </Link>

            <Link
              href="/products"
              onClick={closeMenus}
              className="block px-4 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Shop
            </Link>

            <Link
              href="/products?category=men"
              onClick={closeMenus}
              className="block px-4 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Men
            </Link>

            <Link
              href="/products?category=women"
              onClick={closeMenus}
              className="block px-4 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Women
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
