"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Store,
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  Loader2,
} from "lucide-react";

import { sellerRegister } from "@/services/authApi";

export default function SellerRegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await sellerRegister(form);

      console.log("Seller Register Response:", res);

      if (res.success) {
        alert("✅ Seller Registration Successful");

        router.push("/seller/login");
      } else {
        alert(res.message || "Seller registration failed");
      }
    } catch (error) {
      console.log("Seller Register Error:", error);

      alert(
        error.response?.data?.message ||
          "Seller registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md">

        {/* BRAND */}

        <div className="text-center mb-8">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-black text-white flex items-center justify-center">
            <Store size={24} />
          </div>

          <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-gray-400">
            OVERLAYS / SELLER
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl font-black tracking-tight">
            Create Seller Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Register your store and start selling.
          </p>
        </div>

        {/* CARD */}

        <div className="border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">

          <form onSubmit={handleRegister} className="space-y-5">

            {/* NAME */}

            <div>
              <label className="text-xs font-semibold text-gray-600">
                Seller Name
              </label>

              <div className="relative mt-2">
                <User
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full h-12 border border-gray-200 rounded-xl pl-11 pr-4 text-sm outline-none focus:border-black transition"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}

            <div>
              <label className="text-xs font-semibold text-gray-600">
                Email Address
              </label>

              <div className="relative mt-2">
                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="seller@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full h-12 border border-gray-200 rounded-xl pl-11 pr-4 text-sm outline-none focus:border-black transition"
                  required
                />
              </div>
            </div>

            {/* PHONE */}

            <div>
              <label className="text-xs font-semibold text-gray-600">
                Phone Number
              </label>

              <div className="relative mt-2">
                <Phone
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full h-12 border border-gray-200 rounded-xl pl-11 pr-4 text-sm outline-none focus:border-black transition"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div>
              <label className="text-xs font-semibold text-gray-600">
                Password
              </label>

              <div className="relative mt-2">
                <Lock
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full h-12 border border-gray-200 rounded-xl pl-11 pr-4 text-sm outline-none focus:border-black transition"
                  required
                />
              </div>
            </div>

            {/* REGISTER BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-full bg-black text-white flex items-center justify-center gap-2 text-sm font-semibold hover:bg-gray-800 disabled:opacity-50 transition"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Seller Account
                  <ArrowRight size={17} />
                </>
              )}
            </button>

          </form>

          {/* LOGIN */}

          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100" />
            </div>

            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-[11px] text-gray-400">
                ALREADY A SELLER?
              </span>
            </div>
          </div>

          <Link
            href="/seller/login"
            className="w-full h-12 rounded-full border border-gray-200 flex items-center justify-center gap-2 text-sm font-semibold hover:border-black hover:bg-gray-50 transition"
          >
            Seller Login
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* FOOTER */}

        <p className="text-center text-xs text-gray-400 mt-6">
          By creating an account, you agree to the Overlays seller terms.
        </p>

      </div>
    </main>
  );
}