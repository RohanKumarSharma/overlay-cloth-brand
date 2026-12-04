"use client";

import { useState } from "react";
import { auth } from "../lib/firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    try {
      setLoading(true);
      setError("");

      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
        },
      );

      const result = await signInWithPhoneNumber(
        auth,
        `+91${phone}`,
        window.recaptchaVerifier,
      );

      setConfirmation(result);
      setStep(2);
    } catch (err) {
      console.log(err);

      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    try {
      setLoading(true);

      const result = await confirmation.confirm(otp);

      const idToken = await result.user.getIdToken();

      // Backend verify firebase token

      const res = await fetch(
        "/api/auth/verify-firebase-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            idToken,
          }),
        },
      );

      console.log(idToken)

      const data = await res.json();

      if (data.success) {
        window.dispatchEvent(new Event("userUpdated"));
        router.push("/");
      }
    } catch (err) {
      setError("Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-5">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center">Login</h1>

        {step === 1 ? (
          <>
            <input
              className="w-full border p-3 rounded-lg mt-6"
              placeholder="9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <button
              onClick={sendOtp}
              className="bg-black text-white w-full py-3 rounded-lg mt-5"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </>
        ) : (
          <>
            <input
              className="w-full border p-3 rounded-lg mt-6"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              onClick={verifyOtp}
              className=" bg-black text-white w-full py-3 rounded-lg mt-5"
            >
              Verify OTP
            </button>
          </>
        )}

        {error && <p className="text-red-500 mt-4">{error}</p>}

        <div id="recaptcha-container"></div>
      </div>
    </main>
  );
}
