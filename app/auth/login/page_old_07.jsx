
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaTint,
  FaHeartbeat,
  FaUsers,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          identifier,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "Invalid email/mobile or password");
        return;
      }

      if (result.user?.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-gradient-to-br from-rose-50 via-white to-red-50 p-2 sm:p-4 lg:h-dvh lg:min-h-0 lg:overflow-hidden">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-200/30 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-red-200/30 blur-[100px]" />

      {/* MAIN LOGIN CARD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="relative grid min-h-[700px] w-full max-w-[1500px] overflow-hidden rounded-2xl border border-white bg-white shadow-2xl shadow-red-100/70 sm:min-h-[740px] lg:h-[calc(100dvh-32px)] lg:min-h-0 lg:grid-cols-[1.15fr_0.9fr]"
      >

        {/* ================================= */}
        {/* LEFT DONATION SECTION */}
        {/* ================================= */}

        <section className="relative flex min-h-[650px] flex-col justify-between overflow-hidden bg-[#fff7f7] lg:min-h-0">

          {/* Full Image - No Image Cropping */}
          <img
            src="/images/donation-camp01.png"
            alt="Blood donation campaign"
            className="absolute inset-0 h-full w-full object-contain object-center"
          />

          {/* Image Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/90 via-white/65 to-white/15" />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-white/20" />

          {/* LOGO */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative z-10 flex items-center gap-3 px-6 pt-6 sm:px-9 sm:pt-8 lg:px-10 lg:pt-7"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-lg shadow-red-200 sm:h-14 sm:w-14">
              <FaTint className="text-2xl sm:text-3xl" />
            </div>

            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                Blood<span className="text-red-600">Bank</span>
              </h2>

              <p className="text-xs font-medium text-gray-500 sm:text-sm">
                Donate Blood • Save Lives
              </p>
            </div>
          </motion.div>

          {/* MAIN TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="relative z-10 my-auto max-w-[560px] px-7 py-8 sm:px-10 lg:ml-auto lg:mr-4 lg:px-5 lg:py-5"
          >
            <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-red-600 sm:text-sm">
              Be Someone's Hero
            </p>

            <h1 className="text-4xl font-extrabold leading-[1.12] text-gray-900 sm:text-5xl xl:text-[60px]">
              Give Blood
              <br />
              <span className="text-red-600">Save Lives</span>
            </h1>

            <p className="mt-4 max-w-[420px] text-sm leading-7 text-gray-600 sm:text-base lg:text-lg">
              Be a hero. Donate blood and make a difference in someone's life.
            </p>
          </motion.div>

          {/* BOTTOM BENEFITS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="relative z-10 grid grid-cols-3 bg-white/80 px-2 py-5 backdrop-blur-md sm:px-6 sm:py-6 lg:py-5"
          >

            {/* Benefit 1 */}
            <div className="text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 sm:h-14 sm:w-14">
                <FaTint className="text-2xl sm:text-3xl" />
              </div>

              <p className="text-xs font-bold text-gray-800 sm:text-sm lg:text-base">
                Save Lives
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="border-x border-red-200 text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 sm:h-14 sm:w-14">
                <FaHeartbeat className="text-2xl sm:text-3xl" />
              </div>

              <p className="text-xs font-bold text-gray-800 sm:text-sm lg:text-base">
                Build Health
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 sm:h-14 sm:w-14">
                <FaUsers className="text-2xl sm:text-3xl" />
              </div>

              <p className="text-xs font-bold text-gray-800 sm:text-sm lg:text-base">
                Stronger Community
              </p>
            </div>

          </motion.div>
        </section>

        {/* ================================= */}
        {/* RIGHT LOGIN SECTION */}
        {/* ================================= */}

        <section className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-white px-5 py-10 sm:px-9 lg:min-h-0 lg:px-10 lg:py-5">

          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-rose-50 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-red-50 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative z-10 w-full max-w-[460px]"
          >

            {/* LOGIN LOGO */}
            <div className="mb-5 text-center lg:mb-4">

              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white shadow-xl shadow-red-200 sm:h-24 sm:w-24 lg:h-20 lg:w-20"
              >
                <FaTint className="text-5xl sm:text-6xl lg:text-5xl" />
              </motion.div>

              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Welcome Back
              </h2>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Login to your Blood Bank account
              </p>

            </div>

            {/* LOGIN FORM */}
            <form onSubmit={handleLogin} className="mt-7 space-y-4 lg:mt-6">

              {/* EMAIL / MOBILE */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email or Mobile Number
                </label>

                <div className="flex h-[58px] items-center gap-4 rounded-xl border border-gray-300 bg-white px-4 transition-all focus-within:border-red-500 focus-within:ring-4 focus-within:ring-red-100 sm:h-[62px] sm:px-5">
                  <FaEnvelope className="shrink-0 text-lg text-gray-600" />

                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Email or Mobile Number"
                    autoComplete="username"
                    required
                    className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-500 sm:text-base"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                </label>

                <div className="flex h-[58px] items-center gap-4 rounded-xl border border-gray-300 bg-white px-4 transition-all focus-within:border-red-500 focus-within:ring-4 focus-within:ring-red-100 sm:h-[62px] sm:px-5">
                  <FaLock className="shrink-0 text-lg text-gray-600" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    autoComplete="current-password"
                    required
                    className="h-full w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-500 sm:text-base"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="shrink-0 text-lg text-gray-500 transition hover:text-red-600"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </button>
                </div>
              </div>

              {/* FORGOT PASSWORD */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => router.push("/forgot-password")}
                  className="text-sm font-semibold text-red-600 transition hover:text-red-700"
                >
                  Forgot Password?
                </button>
              </div>

              {/* ERROR */}
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                type="submit"
                className="flex h-[58px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-600 via-red-600 to-rose-600 text-lg font-bold text-white shadow-lg shadow-red-200 transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 sm:h-[62px]"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Please Wait...
                  </>
                ) : (
                  <>
                    <FaSignInAlt />
                    Login
                  </>
                )}
              </motion.button>

            </form>

            {/* OR DIVIDER */}
            <div className="my-6 flex items-center gap-5 lg:my-5">
              <div className="h-px flex-1 bg-gray-200" />

              <span className="text-sm font-medium text-gray-500">
                OR
              </span>

              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* REGISTER */}
            <p className="text-center text-sm text-gray-700 sm:text-base">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => router.push("/register")}
                className="font-bold text-red-600 underline underline-offset-2 transition hover:text-rose-700"
              >
                Register here
              </button>
            </p>

            {/* COPYRIGHT */}
            <p className="mt-7 text-center text-xs text-gray-400 lg:mt-6">
              © {new Date().getFullYear()} Blood Bank. All rights reserved.
            </p>

          </motion.div>

          {/* BOTTOM PINK WAVE */}
          <div className="pointer-events-none absolute bottom-0 left-0 w-full">
            <svg
              viewBox="0 0 900 100"
              preserveAspectRatio="none"
              className="h-20 w-full sm:h-24"
            >
              <path
                d="M0 35 C180 90 270 5 450 40 C620 80 720 5 900 20 L900 100 L0 100 Z"
                fill="#ffe4e6"
              />

              <path
                d="M0 65 C200 100 330 30 500 65 C680 100 760 35 900 40"
                fill="none"
                stroke="#fda4af"
                strokeWidth="3"
              />
            </svg>
          </div>

          {/* HEARTBEAT */}
          <div className="pointer-events-none absolute bottom-4 right-5 z-10 hidden text-red-500 sm:block lg:bottom-3 lg:right-6">
            <svg
              viewBox="0 0 160 45"
              className="w-32 lg:w-36"
              fill="none"
            >
              <path
                d="M2 24 H28 L38 24 L47 5 L59 40 L72 14 L81 24 H103 L113 24 L123 10 C137 -2 150 14 138 27 L126 39 L113 27"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

        </section>
      </motion.div>
    </main>
  );
}
