"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Store, Mail, Lock, ArrowRight, Loader2 } from "lucide-react";

import { sellerLogin } from "@/services/authApi";

export default function SellerLoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await sellerLogin(form);

      console.log("Seller Login Response:", res);

      if (res.success) {
        localStorage.setItem("sellerToken", res.token);

        localStorage.setItem("seller", JSON.stringify(res.seller));

        alert("✅ Seller Login Successful");

        router.push("/seller/orders");
      } else {
        alert(res.message || "Seller login failed");
      }
    } catch (error) {
      console.log("Seller Login Error:", error);

      alert(error.response?.data?.message || "Seller login failed");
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
            Seller Login
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Login to manage your store and orders.
          </p>
        </div>

        {/* CARD */}

        <div className="border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* EMAIL */}

            <div>
              <label className="text-xs font-semibold text-gray-600">
                Email Address
              </label>

              <div className="relative mt-2">
                <Mail
                  size={17}
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />

                <input
                  type="email"
                  placeholder="seller@example.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  className="
                    w-full
                    h-12
                    border
                    border-gray-200
                    rounded-xl
                    pl-11
                    pr-4
                    text-sm
                    outline-none
                    focus:border-black
                    transition
                  "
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
                  className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  className="
                    w-full
                    h-12
                    border
                    border-gray-200
                    rounded-xl
                    pl-11
                    pr-4
                    text-sm
                    outline-none
                    focus:border-black
                    transition
                  "
                  required
                />
              </div>
            </div>

            {/* LOGIN */}

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                h-12
                rounded-full
                bg-black
                text-white
                flex
                items-center
                justify-center
                gap-2
                text-sm
                font-semibold
                hover:bg-gray-800
                disabled:opacity-50
                transition
              "
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Logging in...
                </>
              ) : (
                <>
                  Seller Login
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>

          {/* REGISTER */}

          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100" />
            </div>

            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-[11px] text-gray-400">
                NEW SELLER?
              </span>
            </div>
          </div>

          <Link
            href="/seller/register"
            className="
              w-full
              h-12
              rounded-full
              border
              border-gray-200
              flex
              items-center
              justify-center
              gap-2
              text-sm
              font-semibold
              hover:border-black
              hover:bg-gray-50
              transition
            "
          >
            Create Seller Account
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* FOOTER */}

        <p className="text-center text-xs text-gray-400 mt-6">
          By continuing, you agree to the Overlays seller terms.
        </p>
      </div>
    </main>
  );
}
