import Link from "next/link";
import { Mail, ArrowRight, MessageCircle, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* ================= NEWSLETTER ================= */}

      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                Stay in the loop
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Get the latest drops.
              </h2>

              <p className="text-gray-400 mt-4 max-w-md">
                Be the first to know about new collections, exclusive releases
                and special offers.
              </p>
            </div>

            <div>
              <div className="flex border border-white/20 rounded-full overflow-hidden p-1">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent px-5 py-3 outline-none text-sm placeholder:text-gray-500"
                />

                <button
                  type="button"
                  className="bg-white text-black px-5 md:px-7 rounded-full flex items-center gap-2 font-semibold text-sm hover:bg-gray-200 transition"
                >
                  Subscribe
                  <ArrowRight size={17} />
                </button>
              </div>

              <p className="text-xs text-gray-600 mt-3 px-4">
                By subscribing, you agree to receive updates from Overlays.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN FOOTER ================= */}

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* BRAND */}

          <div className="lg:col-span-2">
            <Link href="/" className="text-3xl font-black tracking-[0.2em]">
              OVERLAYS
            </Link>

            <p className="text-gray-400 mt-5 max-w-sm leading-7">
              Premium streetwear designed for people who move differently.
              Minimal. Bold. Unapologetic.
            </p>

            {/* Social */}

            <div className="flex gap-3 mt-7">
              <a
                href="#"
                className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition"
              >
                <Globe size={18} />
              </a>

              <a
                href="#"
                className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition"
              >
                <MessageCircle size={18} />
              </a>

              <a
                href="mailto:support@overlays.com"
                className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* SHOP */}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest">
              Shop
            </h3>

            <div className="flex flex-col gap-4 mt-6 text-sm text-gray-400">
              <Link href="/products" className="hover:text-white transition">
                All Products
              </Link>

              <Link
                href="/products?category=men"
                className="hover:text-white transition"
              >
                Men
              </Link>

              <Link
                href="/products?category=women"
                className="hover:text-white transition"
              >
                Women
              </Link>

              <Link
                href="/products?subCategory=hoodies"
                className="hover:text-white transition"
              >
                Hoodies
              </Link>

              <Link
                href="/products?subCategory=jackets"
                className="hover:text-white transition"
              >
                Jackets
              </Link>
            </div>
          </div>

          {/* HELP */}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest">
              Help
            </h3>

            <div className="flex flex-col gap-4 mt-6 text-sm text-gray-400">
              <Link href="/profile" className="hover:text-white transition">
                My Account
              </Link>

              <Link href="/orders" className="hover:text-white transition">
                My Orders
              </Link>

              <Link href="/wishlist" className="hover:text-white transition">
                Wishlist
              </Link>

              <Link href="/cart" className="hover:text-white transition">
                Cart
              </Link>

              <a
                href="mailto:support@overlays.com"
                className="hover:text-white transition"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* COMPANY */}

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest">
              Company
            </h3>

            <div className="flex flex-col gap-4 mt-6 text-sm text-gray-400">
              <Link href="/" className="hover:text-white transition">
                About Overlays
              </Link>

              <Link href="/" className="hover:text-white transition">
                Our Story
              </Link>

              <Link href="/" className="hover:text-white transition">
                Privacy Policy
              </Link>

              <Link href="/" className="hover:text-white transition">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM ================= */}

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2026 OVERLAYS. All rights reserved.</p>

            <div className="flex gap-6">
              <span>Premium Streetwear</span>
              <span>Made for the bold.</span>
              <span>Designed by: Rohan Kumar Sharma</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
