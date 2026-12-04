"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SellerLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const [checkingAuth, setCheckingAuth] = useState(true);

  // =====================================================
  // SELLER AUTHENTICATION CHECK
  // =====================================================

  useEffect(() => {
  // Seller login page ko authentication check nahi chahiye
  // if (pathname === "/seller/login") {
  //   setCheckingAuth(false);
  //   return;
  // }

  if (
  pathname === "/seller/login" ||
  pathname === "/seller/register"
) {
  setCheckingAuth(false);
  return;
}

  const checkSellerAuth = async () => {
    try {
      const res = await fetch(
        "/api/auth/me",
        {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        }
      );

      if (!res.ok) {
        router.replace("/seller/login");
        return;
      }

      const data = await res.json();

      if (
        !data.success ||
        !data.user ||
        data.user.role !== "seller"
      ) {
        router.replace("/seller/login");
        return;
      }

      setCheckingAuth(false);
    } catch (error) {
      console.log("Seller Auth Error:", error);

      router.replace("/seller/login");
    }
  };

  checkSellerAuth();
}, [pathname, router]);


// Login page ko layout se bahar rakho
// if (pathname === "/seller/login") {
//   return children;
// }

if (
  pathname === "/seller/login" ||
  pathname === "/seller/register"
) {
  return children;
}

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = async () => {
    try {
      await fetch(
        "/api/auth/logout",
        {
          method: "POST",
          credentials: "include",
        }
      );
    } catch (error) {
      console.log("Logout Error:", error);
    }

    // Browser history me dashboard nahi rakhenge
    router.replace("/seller/login");

    // Refresh so old cached dashboard na dikhe
    router.refresh();
  };

  // =====================================================
  // AUTH CHECK LOADING
  // =====================================================

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">

          <div className="w-9 h-9 border-4 border-gray-300 border-t-black rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-gray-600 text-sm">
            Checking seller authentication...
          </p>

        </div>
      </div>
    );
  }

  // =====================================================
  // MENU
  // =====================================================

  const menu = [
    {
      name: "Dashboard",
      path: "/seller",
      icon: "📊",
    },
    {
      name: "Orders",
      path: "/seller/orders",
      icon: "📦",
    },
    {
      name: "Products",
      path: "/seller/products",
      icon: "🛍️",
    },
    {
      name: "Add Product",
      path: "/seller/products/create",
      icon: "➕",
    },
  ];

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="min-h-screen bg-gray-100">

      {/* =================================================
          TOP NAVBAR
      ================================================= */}

      <header className="fixed top-0 left-0 right-0 h-16 bg-black text-white z-50">

        <div className="h-full px-4 md:px-6 flex items-center justify-between">

          {/* Logo */}

          <Link
            href="/seller"
            className="text-lg md:text-xl font-bold tracking-wide"
          >
            OVERLAYS

            <span className="text-gray-400 text-xs md:text-sm ml-2">
              SELLER
            </span>
          </Link>

          {/* Right Actions */}

          <div className="flex items-center gap-2 md:gap-4">

            <Link
              href="/"
              className="hidden sm:block text-sm text-gray-300 hover:text-white transition"
            >
              View Store
            </Link>

            <button
              onClick={handleLogout}
              className="border border-gray-600 px-3 md:px-4 py-2 rounded-lg text-sm hover:bg-white hover:text-black transition"
            >
              Logout
            </button>

          </div>

        </div>

      </header>

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside className="fixed top-16 left-0 bottom-0 w-64 bg-white border-r hidden md:block">

        <div className="p-5">

          <p className="text-xs uppercase tracking-wider text-gray-400 mb-4">
            Seller Panel
          </p>

          <nav className="space-y-2">

            {menu.map((item) => {

              const active =
                item.path === "/seller"
                  ? pathname === "/seller"
                  : pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
                    active
                      ? "bg-black text-white shadow-sm"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >

                  <span className="text-lg">
                    {item.icon}
                  </span>

                  <span>
                    {item.name}
                  </span>

                </Link>
              );
            })}

          </nav>

          {/* Bottom Links */}

          <div className="border-t mt-8 pt-5">

            <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">
              More
            </p>

            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-100 transition"
            >

              <span>
                🏪
              </span>

              <span>
                View Store
              </span>

            </Link>

          </div>

        </div>

      </aside>

      {/* =================================================
          MOBILE NAV
      ================================================= */}

      <div className="md:hidden fixed top-16 left-0 right-0 bg-white border-b z-40">

        <div className="flex overflow-x-auto gap-2 p-3">

          {menu.map((item) => {

            const active =
              item.path === "/seller"
                ? pathname === "/seller"
                : pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {item.icon} {item.name}
              </Link>
            );
          })}

        </div>

      </div>

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main className="pt-16 md:pl-64">

        <div className="md:hidden pt-14">
          {children}
        </div>

        <div className="hidden md:block">
          {children}
        </div>

      </main>

    </div>
  );
}