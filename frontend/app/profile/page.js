// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   User,
//   Phone,
//   Mail,
//   LogOut,
//   Pencil,
//   Save,
//   X,
// } from "lucide-react";

// export default function ProfilePage() {
//   const router = useRouter();

//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [editing, setEditing] = useState(false);
//   const [saving, setSaving] = useState(false);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   // ==========================================
//   // GET USER
//   // ==========================================

//   const fetchUser = async () => {
//     try {
//       const res = await fetch(
//         "/api/auth/me",
//         {
//           credentials: "include",
//           cache: "no-store",
//         }
//       );

//       if (!res.ok) {
//         router.replace("/login");
//         return;
//       }

//       const data = await res.json();

//       if (!data.success || !data.user) {
//         router.replace("/login");
//         return;
//       }

//       setUser(data.user);
//       setName(data.user.name || "");
//       setEmail(data.user.email || "");
//     } catch (error) {
//       console.log("Profile Error:", error);
//       router.replace("/login");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUser();
//   }, []);

//   // ==========================================
//   // UPDATE PROFILE
//   // ==========================================

//   const handleSave = async () => {
//     if (!name.trim()) {
//       alert("Please enter your name");
//       return;
//     }

//     try {
//       setSaving(true);

//       const res = await fetch(
//         "/api/auth/profile",
//         {
//           method: "PUT",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "include",
//           body: JSON.stringify({
//             name,
//             email,
//           }),
//         }
//       );

//       const data = await res.json();

//       if (!res.ok || !data.success) {
//         alert(
//           data.message || "Failed to update profile"
//         );
//         return;
//       }

//       setUser(data.user);

//       setName(data.user.name || "");
//       setEmail(data.user.email || "");

//       setEditing(false);

//       window.dispatchEvent(new Event("userUpdated"));

//       alert("Profile updated successfully");
//     } catch (error) {
//       console.log("Update Profile Error:", error);

//       alert("Something went wrong");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ==========================================
//   // CANCEL EDIT
//   // ==========================================

//   const handleCancel = () => {
//     setName(user?.name || "");
//     setEmail(user?.email || "");
//     setEditing(false);
//   };

//   // ==========================================
//   // LOGOUT
//   // ==========================================

//   const handleLogout = async () => {
//     try {
//       await fetch(
//         "/api/auth/logout",
//         {
//           method: "POST",
//           credentials: "include",
//         }
//       );
//     } catch (error) {
//       console.log("Logout Error:", error);
//     }

//     router.replace("/login");
//   };

//   // ==========================================
//   // LOADING
//   // ==========================================

//   if (loading) {
//     return (
//       <main className="min-h-screen flex items-center justify-center">
//         <p className="text-gray-500">
//           Loading profile...
//         </p>
//       </main>
//     );
//   }

//   if (!user) {
//     return null;
//   }

//   // ==========================================
//   // UI
//   // ==========================================

//   return (
//     <main className="min-h-screen bg-gray-100 px-5 py-10">

//       <div className="max-w-3xl mx-auto">

//         {/* Header */}

//         <div className="mb-8">

//           <p className="text-sm text-gray-500">
//             Account
//           </p>

//           <h1 className="text-3xl font-bold mt-1">
//             My Profile
//           </h1>

//         </div>

//         {/* Profile Card */}

//         <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

//           {/* Profile Header */}

//           <div className="bg-black text-white p-6">

//             <div className="flex items-center justify-between gap-4">

//               <div className="flex items-center gap-4">

//                 <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center">
//                   <User size={30} />
//                 </div>

//                 <div>

//                   <h2 className="text-xl font-semibold">
//                     {user.name || "Streetwear Enthusiast"}
//                   </h2>

//                   <p className="text-gray-300 text-sm">
//                     Customer Account
//                   </p>

//                 </div>

//               </div>

//               {/* Edit Button */}

//               {!editing && (
//                 <button
//                   onClick={() => setEditing(true)}
//                   className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
//                 >
//                   <Pencil size={16} />
//                   Edit
//                 </button>
//               )}

//             </div>

//           </div>

//           {/* ======================================
//               EDIT FORM
//           ======================================= */}

//           {editing ? (
//             <div className="p-6 space-y-6">

//               {/* Name */}

//               <div>

//                 <label className="block text-sm font-medium mb-2">
//                   Name
//                 </label>

//                 <div className="relative">

//                   <User
//                     size={18}
//                     className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   />

//                   <input
//                     type="text"
//                     value={name}
//                     onChange={(e) =>
//                       setName(e.target.value)
//                     }
//                     className="w-full border rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-black"
//                     placeholder="Enter your name"
//                   />

//                 </div>

//               </div>

//               {/* Email */}

//               <div>

//                 <label className="block text-sm font-medium mb-2">
//                   Email
//                 </label>

//                 <div className="relative">

//                   <Mail
//                     size={18}
//                     className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                   />

//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) =>
//                       setEmail(e.target.value)
//                     }
//                     className="w-full border rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-black"
//                     placeholder="Enter your email"
//                   />

//                 </div>

//               </div>

//               {/* Buttons */}

//               <div className="flex gap-3">

//                 <button
//                   onClick={handleSave}
//                   disabled={saving}
//                   className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition disabled:opacity-50"
//                 >

//                   <Save size={18} />

//                   {saving
//                     ? "Saving..."
//                     : "Save Changes"}

//                 </button>

//                 <button
//                   onClick={handleCancel}
//                   disabled={saving}
//                   className="px-5 flex items-center justify-center gap-2 border rounded-xl font-medium hover:bg-gray-100 transition"
//                 >

//                   <X size={18} />

//                   Cancel

//                 </button>

//               </div>

//             </div>
//           ) : (
//             /* ======================================
//                PROFILE DETAILS
//             ======================================= */

//             <div className="p-6 space-y-6">

//               {/* Name */}

//               <div className="flex items-center gap-4">

//                 <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
//                   <User size={20} />
//                 </div>

//                 <div>

//                   <p className="text-sm text-gray-500">
//                     Name
//                   </p>

//                   <p className="font-medium">
//                     {user.name ||
//                       "Streetwear Enthusiast"}
//                   </p>

//                 </div>

//               </div>

//               {/* Phone */}

//               <div className="flex items-center gap-4">

//                 <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
//                   <Phone size={20} />
//                 </div>

//                 <div>

//                   <p className="text-sm text-gray-500">
//                     Phone
//                   </p>

//                   <p className="font-medium">
//                     {user.phone || "Not available"}
//                   </p>

//                 </div>

//               </div>

//               {/* Email */}

//               <div className="flex items-center gap-4">

//                 <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
//                   <Mail size={20} />
//                 </div>

//                 <div>

//                   <p className="text-sm text-gray-500">
//                     Email
//                   </p>

//                   <p className="font-medium">
//                     {user.email || "Not added"}
//                   </p>

//                 </div>

//               </div>

//             </div>
//           )}

//           {/* Logout */}

//           {!editing && (
//             <div className="border-t p-6">

//               <button
//                 onClick={handleLogout}
//                 className="flex items-center justify-center gap-2 w-full bg-red-500 text-white py-3 rounded-xl font-medium hover:bg-red-600 transition"
//               >

//                 <LogOut size={18} />

//                 Logout

//               </button>

//             </div>
//           )}

//         </div>

//       </div>

//     </main>
//   );
// }





"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  User,
  Phone,
  Mail,
  LogOut,
  Pencil,
  Save,
  X,
  Package,
  Heart,
  ShoppingBag,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // =========================
  // GET USER
  // =========================

  const fetchUser = async () => {
    try {
      const res = await fetch(
        "/api/auth/me",
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      if (!res.ok) {
        router.replace("/login");
        return;
      }

      const data = await res.json();

      if (!data.success || !data.user) {
        router.replace("/login");
        return;
      }

      setUser(data.user);

      setName(data.user.name || "");
      setEmail(data.user.email || "");
    } catch (error) {
      console.log("Profile Error:", error);

      router.replace("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  // =========================
  // UPDATE PROFILE
  // =========================

  const handleSave = async () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    try {
      setSaving(true);

      const res = await fetch(
        "/api/auth/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            name,
            email,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(
          data.message ||
            "Failed to update profile"
        );

        return;
      }

      setUser(data.user);

      setName(data.user.name || "");
      setEmail(data.user.email || "");

      setEditing(false);

      window.dispatchEvent(
        new Event("userUpdated")
      );

      alert("Profile updated successfully");
    } catch (error) {
      console.log("Update Profile Error:", error);

      alert("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  // =========================
  // CANCEL EDIT
  // =========================

  const handleCancel = () => {
    setName(user?.name || "");
    setEmail(user?.email || "");

    setEditing(false);
  };

  // =========================
  // LOGOUT
  // =========================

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

    router.replace("/login");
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
            Loading your profile...
          </p>

        </div>

      </main>
    );
  }

  if (!user) {
    return null;
  }

  // =========================
  // AVATAR LETTER
  // =========================

  const avatarLetter =
    user.name?.charAt(0)?.toUpperCase() || "U";

  return (
    <main className="min-h-screen bg-white">

      {/* =========================
          HEADER
      ========================= */}

      <section className="border-b border-gray-100">

        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-8">

          <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">
            OVERLAYS / ACCOUNT
          </p>

          <h1 className="mt-2 text-4xl sm:text-5xl font-black tracking-tight">
            My Account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your profile and shopping activity.
          </p>

        </div>

      </section>


      {/* =========================
          CONTENT
      ========================= */}

      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-8 md:py-10">

        <div className="grid lg:grid-cols-[1fr_320px] gap-7">


          {/* =========================
              LEFT
          ========================= */}

          <div className="space-y-6">

            {/* PROFILE HERO */}

            <div className="rounded-2xl overflow-hidden border border-gray-100">

              <div className="bg-black text-white p-6 sm:p-8">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

                  <div className="flex items-center gap-4">

                    {/* AVATAR */}

                    <div
                      className="
                        w-16
                        h-16
                        sm:w-20
                        sm:h-20
                        rounded-full
                        bg-white
                        text-black
                        flex
                        items-center
                        justify-center
                        text-2xl
                        sm:text-3xl
                        font-black
                        shrink-0
                      "
                    >
                      {avatarLetter}
                    </div>


                    <div>

                      <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
                        Customer Account
                      </p>

                      <h2 className="text-xl sm:text-2xl font-bold mt-1">
                        {user.name ||
                          "Streetwear Enthusiast"}
                      </h2>

                      <p className="text-sm text-gray-400 mt-1">
                        Welcome back to Overlays.
                      </p>

                    </div>

                  </div>


                  {!editing && (
                    <button
                      onClick={() =>
                        setEditing(true)
                      }
                      className="
                        inline-flex
                        items-center
                        justify-center
                        gap-2
                        bg-white
                        text-black
                        px-5
                        py-2.5
                        rounded-full
                        text-sm
                        font-semibold
                        hover:bg-gray-200
                        transition
                      "
                    >
                      <Pencil size={15} />

                      Edit Profile
                    </button>
                  )}

                </div>

              </div>


              {/* PROFILE BODY */}

              {editing ? (

                <div className="bg-white p-6 sm:p-8">

                  <div className="space-y-5">

                    {/* NAME */}

                    <div>

                      <label className="text-xs font-semibold text-gray-600">
                        Name
                      </label>

                      <div className="relative mt-2">

                        <User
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
                          type="text"
                          value={name}
                          onChange={(e) =>
                            setName(
                              e.target.value
                            )
                          }
                          placeholder="Enter your name"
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
                        />

                      </div>

                    </div>


                    {/* EMAIL */}

                    <div>

                      <label className="text-xs font-semibold text-gray-600">
                        Email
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
                          value={email}
                          onChange={(e) =>
                            setEmail(
                              e.target.value
                            )
                          }
                          placeholder="Enter your email"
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
                        />

                      </div>

                    </div>


                    {/* ACTIONS */}

                    <div className="flex flex-col sm:flex-row gap-3 pt-2">

                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="
                          flex-1
                          h-12
                          flex
                          items-center
                          justify-center
                          gap-2
                          bg-black
                          text-white
                          rounded-full
                          text-sm
                          font-semibold
                          hover:bg-gray-800
                          disabled:opacity-50
                          transition
                        "
                      >

                        {saving ? (
                          <>
                            <Loader2
                              size={17}
                              className="animate-spin"
                            />

                            Saving...
                          </>
                        ) : (
                          <>
                            <Save size={17} />

                            Save Changes
                          </>
                        )}

                      </button>


                      <button
                        onClick={handleCancel}
                        disabled={saving}
                        className="
                          h-12
                          px-6
                          flex
                          items-center
                          justify-center
                          gap-2
                          border
                          border-gray-200
                          rounded-full
                          text-sm
                          font-semibold
                          hover:border-black
                          transition
                        "
                      >
                        <X size={17} />

                        Cancel
                      </button>

                    </div>

                  </div>

                </div>

              ) : (

                <div className="bg-white divide-y divide-gray-100">

                  {/* NAME */}

                  <div className="flex items-center gap-4 p-5 sm:p-6">

                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                      <User size={18} />
                    </div>

                    <div>

                      <p className="text-[10px] uppercase tracking-wider text-gray-400">
                        Name
                      </p>

                      <p className="text-sm font-semibold mt-1">
                        {user.name ||
                          "Streetwear Enthusiast"}
                      </p>

                    </div>

                  </div>


                  {/* PHONE */}

                  <div className="flex items-center gap-4 p-5 sm:p-6">

                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                      <Phone size={18} />
                    </div>

                    <div>

                      <p className="text-[10px] uppercase tracking-wider text-gray-400">
                        Phone
                      </p>

                      <p className="text-sm font-semibold mt-1">
                        {user.phone ||
                          "Not available"}
                      </p>

                    </div>

                  </div>


                  {/* EMAIL */}

                  <div className="flex items-center gap-4 p-5 sm:p-6">

                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                      <Mail size={18} />
                    </div>

                    <div className="min-w-0">

                      <p className="text-[10px] uppercase tracking-wider text-gray-400">
                        Email
                      </p>

                      <p className="text-sm font-semibold mt-1 break-all">
                        {user.email ||
                          "Not added"}
                      </p>

                    </div>

                  </div>

                </div>

              )}

            </div>


            {/* ACCOUNT LINKS */}

            <div>

              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 mb-3">
                Quick Access
              </p>

              <div className="grid sm:grid-cols-3 gap-3">

                {/* ORDERS */}

                <Link
                  href="/orders"
                  className="
                    group
                    border
                    border-gray-100
                    rounded-2xl
                    p-5
                    hover:border-black
                    hover:shadow-sm
                    transition
                  "
                >

                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition">
                    <Package size={18} />
                  </div>

                  <h3 className="font-semibold mt-4">
                    My Orders
                  </h3>

                  <div className="flex items-center justify-between mt-2">

                    <p className="text-xs text-gray-400">
                      Track purchases
                    </p>

                    <ArrowRight
                      size={15}
                      className="
                        group-hover:translate-x-1
                        transition
                      "
                    />

                  </div>

                </Link>


                {/* WISHLIST */}

                <Link
                  href="/wishlist"
                  className="
                    group
                    border
                    border-gray-100
                    rounded-2xl
                    p-5
                    hover:border-black
                    hover:shadow-sm
                    transition
                  "
                >

                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition">
                    <Heart size={18} />
                  </div>

                  <h3 className="font-semibold mt-4">
                    Wishlist
                  </h3>

                  <div className="flex items-center justify-between mt-2">

                    <p className="text-xs text-gray-400">
                      Saved products
                    </p>

                    <ArrowRight
                      size={15}
                      className="
                        group-hover:translate-x-1
                        transition
                      "
                    />

                  </div>

                </Link>


                {/* CART */}

                <Link
                  href="/cart"
                  className="
                    group
                    border
                    border-gray-100
                    rounded-2xl
                    p-5
                    hover:border-black
                    hover:shadow-sm
                    transition
                  "
                >

                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition">
                    <ShoppingBag size={18} />
                  </div>

                  <h3 className="font-semibold mt-4">
                    Shopping Cart
                  </h3>

                  <div className="flex items-center justify-between mt-2">

                    <p className="text-xs text-gray-400">
                      View your cart
                    </p>

                    <ArrowRight
                      size={15}
                      className="
                        group-hover:translate-x-1
                        transition
                      "
                    />

                  </div>

                </Link>

              </div>

            </div>


            {/* SECURITY */}

            <div className="rounded-2xl bg-gray-50 p-5 sm:p-6">

              <div className="flex items-start gap-3">

                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} />
                </div>

                <div>

                  <h3 className="text-sm font-semibold">
                    Your account is secure
                  </h3>

                  <p className="text-xs text-gray-500 mt-1 leading-5">
                    Your personal information is protected
                    and only used to manage your Overlays
                    account.
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* =========================
              RIGHT SIDEBAR
          ========================= */}

          <aside>

            <div className="lg:sticky lg:top-24 border border-gray-100 rounded-2xl p-5 sm:p-6">

              <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400">
                Account
              </p>

              <h2 className="text-xl font-bold mt-1">
                Account Actions
              </h2>


              <div className="mt-6 space-y-2">

                <Link
                  href="/orders"
                  className="
                    flex
                    items-center
                    justify-between
                    p-3.5
                    rounded-xl
                    hover:bg-gray-50
                    transition
                  "
                >

                  <span className="flex items-center gap-3 text-sm font-medium">

                    <Package size={17} />

                    Orders

                  </span>

                  <ArrowRight size={15} />

                </Link>


                <Link
                  href="/wishlist"
                  className="
                    flex
                    items-center
                    justify-between
                    p-3.5
                    rounded-xl
                    hover:bg-gray-50
                    transition
                  "
                >

                  <span className="flex items-center gap-3 text-sm font-medium">

                    <Heart size={17} />

                    Wishlist

                  </span>

                  <ArrowRight size={15} />

                </Link>


                <Link
                  href="/cart"
                  className="
                    flex
                    items-center
                    justify-between
                    p-3.5
                    rounded-xl
                    hover:bg-gray-50
                    transition
                  "
                >

                  <span className="flex items-center gap-3 text-sm font-medium">

                    <ShoppingBag size={17} />

                    Cart

                  </span>

                  <ArrowRight size={15} />

                </Link>

              </div>


              {/* LOGOUT */}

              <div className="border-t border-gray-100 mt-5 pt-5">

                <button
                  onClick={handleLogout}
                  className="
                    w-full
                    h-12
                    rounded-full
                    border
                    border-red-200
                    text-red-600
                    flex
                    items-center
                    justify-center
                    gap-2
                    text-sm
                    font-semibold
                    hover:bg-red-50
                    transition
                  "
                >

                  <LogOut size={17} />

                  Logout

                </button>

              </div>

            </div>

          </aside>

        </div>

      </section>

    </main>
  );
}