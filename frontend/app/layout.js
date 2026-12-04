import "./globals.css";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
import { WishlistProvider } from "@/context/WishlistContext";
import SiteLayout from "@/components/SiteLayout";
import Script from "next/script";

export const metadata = {
  title: "Overlays | Premium Streetwear",
  description: "Luxury Streetwear Store",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />
        {/* <WishlistProvider>
          <Navbar />

          {children}

          <Footer />
        </WishlistProvider> */}

        <WishlistProvider>
          <SiteLayout>{children}</SiteLayout>
        </WishlistProvider>
      </body>
    </html>
  );
}
