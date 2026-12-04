"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SiteLayout({ children }) {
  const pathname = usePathname();

  const isSellerPage = pathname.startsWith("/seller");

  return (
    <>
      {!isSellerPage && <Navbar />}

      {children}

      {!isSellerPage && <Footer />}
    </>
  );
}   