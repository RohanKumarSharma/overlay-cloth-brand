// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";

// import { getCart, clearCart } from "@/services/cartApi";

// import { placeOrder } from "@/services/orderApi";

// export default function CheckoutPage() {
//   const router = useRouter();

//   const [cart, setCart] = useState(null);

//   const [form, setForm] = useState({
//     fullName: "",
//     phone: "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",
//     paymentMethod: "COD",
//   });

//   // Fetch cart
//   useEffect(() => {
//     const fetchCart = async () => {
//       try {
//         const res = await getCart();
//         setCart(res.cart);
//       } catch (error) {
//         console.log("Cart Error:", error);
//       }
//     };

//     fetchCart();
//   }, []);

//   // Razorpay Payment
//   const handlePayment = async () => {
//     try {
//       // Cart check
//       if (!cart || !cart.totalPrice) {
//         alert("Cart is empty");
//         return;
//       }

//       // Shipping address check
//       if (
//         !form.fullName ||
//         !form.phone ||
//         !form.address ||
//         !form.city ||
//         !form.state ||
//         !form.pincode
//       ) {
//         alert("Please fill all shipping details");
//         return;
//       }

//       // Create MongoDB Order + Razorpay Order
//       const res = await fetch("/api/orders/online", {
//         method: "POST",
//         credentials: "include",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           fullName: form.fullName,
//           phone: form.phone,
//           address: form.address,
//           city: form.city,
//           state: form.state,
//           pincode: form.pincode,
//         }),
//       });

//       const data = await res.json();

//       console.log("Online Order Response:", data);

//       if (!data.success || !data.order || !data.razorpayOrder) {
//         alert(data.message || "Unable to create payment order");
//         return;
//       }

//       // Razorpay public key
//       const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

//       console.log("KEY:", razorpayKey);

//       if (!razorpayKey) {
//         alert("Razorpay key not found");
//         return;
//       }

//       // Razorpay SDK check
//       if (!window.Razorpay) {
//         alert("Razorpay SDK load nahi hua. Page refresh karo.");
//         return;
//       }

//       // Razorpay options
//       const options = {
//         key: razorpayKey,

//         amount: data.razorpayOrder.amount,

//         currency: data.razorpayOrder.currency,

//         name: "Overlays",

//         description: "Order Payment",

//         order_id: data.razorpayOrder.id,

//         handler: async function (response) {
//           try {
//             console.log("Payment Success:", response);

//             // Verify payment
//             const verifyRes = await fetch(
//               "/api/payment/verify",
//               {
//                 method: "POST",
//                 credentials: "include",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                   razorpay_order_id: response.razorpay_order_id,

//                   razorpay_payment_id: response.razorpay_payment_id,

//                   razorpay_signature: response.razorpay_signature,
//                 }),
//               },
//             );

//             const verifyData = await verifyRes.json();

//             console.log("Verification Response:", verifyData);

//             if (verifyData.success) {
//               // Payment successful hone ke baad cart clear
//               await clearCart();

//               alert("✅ Payment Successful & Verified!");

//               router.push("/orders");
//             } else {
//               alert("❌ Payment verification failed");
//             }
//           } catch (error) {
//             console.log("Verification Error:", error);

//             alert("Payment verification failed");
//           }
//         },

//         theme: {
//           color: "#000000",
//         },
//       };

//       // Open Razorpay
//       const razorpay = new window.Razorpay(options);

//       razorpay.open();
//     } catch (error) {
//       console.log("Payment Error:", error);

//       alert("Payment failed");
//     }
//   };

//   // COD Order
//   const handlePlaceOrder = async () => {
//     try {
//       await placeOrder(form);

//       alert("✅ Order Placed Successfully");

//       router.push("/orders");
//     } catch (error) {
//       console.log(error);

//       alert(error.response?.data?.message || "Failed to place order");
//     }
//   };

//   if (!cart) {
//     return (
//       <div className="flex justify-center items-center h-96">Loading...</div>
//     );
//   }

//   if (!cart.items || cart.items.length === 0) {
//     return (
//       <div className="text-center py-20">
//         <h1 className="text-3xl font-bold">Your Cart is Empty 🛒</h1>
//       </div>
//     );
//   }

//   return (
//     <main className="max-w-6xl mx-auto px-6 py-10">
//       <h1 className="text-4xl font-bold mb-10">Checkout</h1>

//       <div className="grid md:grid-cols-2 gap-10">
//         {/* Shipping Address */}
//         <div className="border rounded-xl p-6">
//           <h2 className="text-2xl font-semibold mb-5">Shipping Address</h2>

//           <input
//             type="text"
//             placeholder="Full Name"
//             value={form.fullName}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 fullName: e.target.value,
//               })
//             }
//             className="w-full border rounded-lg p-3 mb-4"
//           />

//           <input
//             type="text"
//             placeholder="Phone Number"
//             value={form.phone}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 phone: e.target.value,
//               })
//             }
//             className="w-full border rounded-lg p-3 mb-4"
//           />

//           <textarea
//             placeholder="Full Address"
//             value={form.address}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 address: e.target.value,
//               })
//             }
//             className="w-full border rounded-lg p-3 mb-4 h-28"
//           />

//           <input
//             type="text"
//             placeholder="City"
//             value={form.city}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 city: e.target.value,
//               })
//             }
//             className="w-full border rounded-lg p-3 mb-4"
//           />

//           <input
//             type="text"
//             placeholder="State"
//             value={form.state}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 state: e.target.value,
//               })
//             }
//             className="w-full border rounded-lg p-3 mb-4"
//           />

//           <input
//             type="text"
//             placeholder="Pincode"
//             value={form.pincode}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 pincode: e.target.value,
//               })
//             }
//             className="w-full border rounded-lg p-3"
//           />
//         </div>

//         {/* Order Summary */}
//         <div className="border rounded-xl p-6">
//           <h2 className="text-2xl font-semibold mb-5">Order Summary</h2>

//           <div className="flex justify-between mb-3">
//             <span>Subtotal</span>

//             <span>₹{cart.totalPrice || 0}</span>
//           </div>

//           <div className="flex justify-between mb-3">
//             <span>Shipping</span>

//             <span>Free</span>
//           </div>

//           <hr className="my-4" />

//           <div className="flex justify-between text-xl font-bold">
//             <span>Total</span>

//             <span>₹{cart.totalPrice || 0}</span>
//           </div>

//           {/* Razorpay */}
//           <button
//             onClick={handlePayment}
//             className="w-full bg-black text-white py-3 rounded-lg mt-8"
//           >
//             Pay Now
//           </button>
//         </div>
//       </div>
//     </main>
//   );
// }




"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  CreditCard,
  Banknote,
  Lock,
  ArrowLeft,
  ArrowRight,
  Loader2,
  ShoppingBag,
} from "lucide-react";

import { getCart, clearCart } from "@/services/cartApi";
import { placeOrder } from "@/services/orderApi";

export default function CheckoutPage() {
  const router = useRouter();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "ONLINE",
  });

  // =========================
  // FETCH CART
  // =========================

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await getCart();
        setCart(res.cart);
      } catch (error) {
        console.log("Cart Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // =========================
  // FORM CHANGE
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // VALIDATE
  // =========================

  const validateForm = () => {
    if (
      !form.fullName.trim() ||
      !form.phone.trim() ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !form.pincode.trim()
    ) {
      alert("Please fill all shipping details");
      return false;
    }

    return true;
  };

  // =========================
  // RAZORPAY PAYMENT
  // =========================

  const handlePayment = async () => {
    if (!cart || !cart.totalPrice) {
      alert("Cart is empty");
      return;
    }

    if (!validateForm()) {
      return;
    }

    try {
      setProcessing(true);

      const res = await fetch(
        "/api/orders/online",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: form.fullName,
            phone: form.phone,
            address: form.address,
            city: form.city,
            state: form.state,
            pincode: form.pincode,
          }),
        }
      );

      const data = await res.json();

      if (
        !data.success ||
        !data.order ||
        !data.razorpayOrder
      ) {
        alert(
          data.message ||
            "Unable to create payment order"
        );

        setProcessing(false);
        return;
      }

      const razorpayKey =
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

      if (!razorpayKey) {
        alert("Razorpay key not found");
        setProcessing(false);
        return;
      }

      if (!window.Razorpay) {
        alert(
          "Razorpay SDK load nahi hua. Page refresh karo."
        );

        setProcessing(false);
        return;
      }

      const options = {
        key: razorpayKey,

        amount: data.razorpayOrder.amount,

        currency: data.razorpayOrder.currency,

        name: "Overlays",

        description: "Premium Streetwear Order",

        order_id: data.razorpayOrder.id,

        handler: async function (response) {
          try {
            const verifyRes = await fetch(
              "/api/payment/verify",
              {
                method: "POST",
                credentials: "include",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  razorpay_order_id:
                    response.razorpay_order_id,

                  razorpay_payment_id:
                    response.razorpay_payment_id,

                  razorpay_signature:
                    response.razorpay_signature,
                }),
              }
            );

            const verifyData =
              await verifyRes.json();

            if (verifyData.success) {
              await clearCart();

              alert(
                "Payment Successful & Verified!"
              );

              router.push("/orders");
            } else {
              alert(
                "Payment verification failed"
              );
            }
          } catch (error) {
            console.log(
              "Verification Error:",
              error
            );

            alert(
              "Payment verification failed"
            );
          } finally {
            setProcessing(false);
          }
        },

        modal: {
          ondismiss: function () {
            setProcessing(false);
          },
        },

        theme: {
          color: "#000000",
        },
      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.log("Payment Error:", error);

      alert(
        error?.response?.data?.message ||
          "Payment failed"
      );

      setProcessing(false);
    }
  };

  // =========================
  // COD ORDER
  // =========================

  const handlePlaceOrder = async () => {
    if (!cart || !cart.totalPrice) {
      alert("Cart is empty");
      return;
    }

    if (!validateForm()) {
      return;
    }

    try {
      setProcessing(true);

      await placeOrder({
        ...form,
        paymentMethod: "COD",
      });

      alert("Order Placed Successfully");

      router.push("/orders");
    } catch (error) {
      console.log("COD ORDER ERROR:", error);

      alert(
        error?.response?.data?.message ||
          "Failed to place order"
      );
    } finally {
      setProcessing(false);
    }
  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2
            size={28}
            className="animate-spin"
          />

          <p className="text-sm text-gray-500">
            Preparing checkout...
          </p>
        </div>
      </main>
    );
  }

  // =========================
  // EMPTY CART
  // =========================

  if (
    !cart ||
    !cart.items ||
    cart.items.length === 0
  ) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-5">

        <div className="text-center">

          <div className="w-20 h-20 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
            <ShoppingBag size={30} />
          </div>

          <h1 className="mt-6 text-3xl font-black">
            Your Cart is Empty
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Add something to your cart before checkout.
          </p>

          <button
            onClick={() => router.push("/products")}
            className="
              mt-6
              bg-black
              text-white
              px-7
              py-3
              rounded-full
              text-sm
              font-semibold
            "
          >
            Continue Shopping
          </button>

        </div>

      </main>
    );
  }

  // =========================
  // CHECKOUT
  // =========================

  return (
    <main className="min-h-screen bg-white">

      {/* =========================
          HEADER
      ========================= */}

      <section className="border-b border-gray-100">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-7">

          <button
            onClick={() => router.push("/cart")}
            className="
              flex
              items-center
              gap-2
              text-xs
              sm:text-sm
              text-gray-500
              hover:text-black
              transition
            "
          >
            <ArrowLeft size={15} />

            Back to Cart
          </button>

          <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-gray-400">
            OVERLAYS / CHECKOUT
          </p>

          <h1 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight">
            Checkout
          </h1>

        </div>

      </section>


      {/* =========================
          CONTENT
      ========================= */}

      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-8 md:py-10">

        <div className="grid lg:grid-cols-[1fr_380px] gap-8 lg:gap-14">

          {/* =========================
              LEFT
          ========================= */}

          <div className="space-y-6">

            {/* SHIPPING */}

            <div className="border border-gray-100 rounded-2xl p-5 sm:p-7">

              <div className="flex items-center gap-3 mb-7">

                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                  <MapPin size={18} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400">
                    Step 01
                  </p>

                  <h2 className="text-lg sm:text-xl font-bold">
                    Shipping Address
                  </h2>
                </div>

              </div>


              <div className="grid sm:grid-cols-2 gap-4">

                {/* FULL NAME */}

                <div className="sm:col-span-2">

                  <label className="text-xs font-semibold text-gray-600">
                    Full Name
                  </label>

                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="
                      w-full
                      mt-2
                      h-12
                      border
                      border-gray-200
                      rounded-xl
                      px-4
                      text-sm
                      outline-none
                      focus:border-black
                      transition
                    "
                  />

                </div>


                {/* PHONE */}

                <div>

                  <label className="text-xs font-semibold text-gray-600">
                    Phone Number
                  </label>

                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10 digit mobile number"
                    className="
                      w-full
                      mt-2
                      h-12
                      border
                      border-gray-200
                      rounded-xl
                      px-4
                      text-sm
                      outline-none
                      focus:border-black
                      transition
                    "
                  />

                </div>


                {/* PINCODE */}

                <div>

                  <label className="text-xs font-semibold text-gray-600">
                    Pincode
                  </label>

                  <input
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="Enter pincode"
                    className="
                      w-full
                      mt-2
                      h-12
                      border
                      border-gray-200
                      rounded-xl
                      px-4
                      text-sm
                      outline-none
                      focus:border-black
                      transition
                    "
                  />

                </div>


                {/* ADDRESS */}

                <div className="sm:col-span-2">

                  <label className="text-xs font-semibold text-gray-600">
                    Full Address
                  </label>

                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="House no., street, area..."
                    rows={4}
                    className="
                      w-full
                      mt-2
                      border
                      border-gray-200
                      rounded-xl
                      p-4
                      text-sm
                      outline-none
                      resize-none
                      focus:border-black
                      transition
                    "
                  />

                </div>


                {/* CITY */}

                <div>

                  <label className="text-xs font-semibold text-gray-600">
                    City
                  </label>

                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    className="
                      w-full
                      mt-2
                      h-12
                      border
                      border-gray-200
                      rounded-xl
                      px-4
                      text-sm
                      outline-none
                      focus:border-black
                      transition
                    "
                  />

                </div>


                {/* STATE */}

                <div>

                  <label className="text-xs font-semibold text-gray-600">
                    State
                  </label>

                  <input
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                    className="
                      w-full
                      mt-2
                      h-12
                      border
                      border-gray-200
                      rounded-xl
                      px-4
                      text-sm
                      outline-none
                      focus:border-black
                      transition
                    "
                  />

                </div>

              </div>

            </div>


            {/* PAYMENT */}

            <div className="border border-gray-100 rounded-2xl p-5 sm:p-7">

              <div className="flex items-center gap-3 mb-6">

                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
                  <CreditCard size={18} />
                </div>

                <div>

                  <p className="text-[10px] uppercase tracking-widest text-gray-400">
                    Step 02
                  </p>

                  <h2 className="text-lg sm:text-xl font-bold">
                    Payment Method
                  </h2>

                </div>

              </div>


              <div className="space-y-3">

                {/* ONLINE */}

                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      paymentMethod: "ONLINE",
                    }))
                  }
                  className={`
                    w-full
                    flex
                    items-center
                    gap-4
                    p-4
                    rounded-xl
                    border
                    text-left
                    transition
                    ${
                      form.paymentMethod === "ONLINE"
                        ? "border-black bg-gray-50"
                        : "border-gray-200 hover:border-gray-400"
                    }
                  `}
                >

                  <div
                    className={`
                      w-5
                      h-5
                      rounded-full
                      border
                      flex
                      items-center
                      justify-center
                      ${
                        form.paymentMethod ===
                        "ONLINE"
                          ? "border-black"
                          : "border-gray-300"
                      }
                    `}
                  >
                    {form.paymentMethod ===
                      "ONLINE" && (
                      <span className="w-2.5 h-2.5 bg-black rounded-full" />
                    )}
                  </div>

                  <CreditCard size={20} />

                  <div className="flex-1">

                    <p className="font-semibold text-sm">
                      Online Payment
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Pay securely with Razorpay
                    </p>

                  </div>

                </button>


                {/* COD */}

                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      paymentMethod: "COD",
                    }))
                  }
                  className={`
                    w-full
                    flex
                    items-center
                    gap-4
                    p-4
                    rounded-xl
                    border
                    text-left
                    transition
                    ${
                      form.paymentMethod === "COD"
                        ? "border-black bg-gray-50"
                        : "border-gray-200 hover:border-gray-400"
                    }
                  `}
                >

                  <div
                    className={`
                      w-5
                      h-5
                      rounded-full
                      border
                      flex
                      items-center
                      justify-center
                      ${
                        form.paymentMethod === "COD"
                          ? "border-black"
                          : "border-gray-300"
                      }
                    `}
                  >
                    {form.paymentMethod === "COD" && (
                      <span className="w-2.5 h-2.5 bg-black rounded-full" />
                    )}
                  </div>

                  <Banknote size={20} />

                  <div className="flex-1">

                    <p className="font-semibold text-sm">
                      Cash on Delivery
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Pay when your order arrives
                    </p>

                  </div>

                </button>

              </div>

            </div>

          </div>


          {/* =========================
              RIGHT - SUMMARY
          ========================= */}

          <aside>

            <div className="lg:sticky lg:top-24 border border-gray-100 rounded-2xl p-5 sm:p-6">

              <div className="flex items-center justify-between">

                <h2 className="text-xl font-bold">
                  Order Summary
                </h2>

                <span className="text-xs text-gray-400">
                  {cart.items.length} items
                </span>

              </div>


              {/* PRODUCTS */}

              <div className="mt-6 space-y-4">

                {cart.items.map((item) => (

                  <div
                    key={item._id}
                    className="flex gap-3"
                  >

                    <div className="w-16 h-20 rounded-lg overflow-hidden bg-gray-100 shrink-0">

                      <img
                        src={
                          item.product.images?.[0] ||
                          "/placeholder.png"
                        }
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />

                    </div>


                    <div className="min-w-0 flex-1">

                      <p className="text-sm font-semibold line-clamp-2">
                        {item.product.name}
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        Size: {item.size} · Qty:{" "}
                        {item.quantity}
                      </p>

                      <p className="text-sm font-bold mt-2">
                        ₹
                        {(
                          item.product.price *
                          item.quantity
                        ).toLocaleString("en-IN")}
                      </p>

                    </div>

                  </div>

                ))}

              </div>


              <div className="border-t border-gray-100 my-6" />


              {/* PRICE */}

              <div className="space-y-3 text-sm">

                <div className="flex justify-between text-gray-500">

                  <span>Subtotal</span>

                  <span className="text-black">
                    ₹
                    {cart.totalPrice?.toLocaleString(
                      "en-IN"
                    )}
                  </span>

                </div>


                <div className="flex justify-between text-gray-500">

                  <span>Shipping</span>

                  <span className="text-green-600 font-medium">
                    Free
                  </span>

                </div>

              </div>


              <div className="border-t border-gray-100 my-5" />


              <div className="flex justify-between items-center">

                <span className="font-semibold">
                  Total
                </span>

                <span className="text-2xl font-black">
                  ₹
                  {cart.totalPrice?.toLocaleString(
                    "en-IN"
                  )}
                </span>

              </div>


              {/* ACTION */}

              <button
                type="button"
                disabled={processing}
                onClick={
                  form.paymentMethod === "COD"
                    ? handlePlaceOrder
                    : handlePayment
                }
                className="
                  w-full
                  h-14
                  mt-6
                  bg-black
                  text-white
                  rounded-full
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-sm
                  font-semibold
                  hover:bg-gray-800
                  active:scale-[0.98]
                  disabled:opacity-50
                  transition
                "
              >

                {processing ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />

                    Processing...
                  </>
                ) : form.paymentMethod === "COD" ? (
                  <>
                    <Banknote size={18} />

                    Place Order
                  </>
                ) : (
                  <>
                    <CreditCard size={18} />

                    Pay Now
                  </>
                )}

              </button>


              {/* SECURITY */}

              <div className="flex items-center justify-center gap-2 mt-5 text-[10px] text-gray-400">

                <Lock size={12} />

                Secure & protected checkout

              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}