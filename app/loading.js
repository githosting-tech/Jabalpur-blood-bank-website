
"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaTint, FaHeartbeat } from "react-icons/fa";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-white">

      {/* Background Glow */}
      <div className="absolute h-72 w-72 rounded-full bg-red-100/60 blur-3xl" />

      <div className="relative flex flex-col items-center">

        {/* Animated Loader */}
        <div className="relative flex h-32 w-32 items-center justify-center">

          {/* Rotating Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-[3px] border-red-100 border-t-red-600 border-r-rose-500"
            animate={{ rotate: 360 }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Inner Ring */}
          <motion.div
            className="absolute inset-3 rounded-full border border-dashed border-red-300"
            animate={{ rotate: -360 }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* Blood Drop */}
          <motion.div
            animate={{
              y: [0, -9, 0],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-700 via-red-600 to-rose-600 shadow-xl shadow-red-300/60"
          >
            <FaTint className="text-4xl text-white drop-shadow-md" />
          </motion.div>

          {/* Heartbeat Icon */}
          <motion.div
            animate={{ scale: [1, 1.25, 1] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
            }}
            className="absolute -right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md"
          >
            <FaHeartbeat className="text-sm" />
          </motion.div>
        </div>

        {/* Website Name */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-7 text-xl font-extrabold tracking-wide text-gray-800"
        >
          Jabalpur <span className="text-red-600">Blood Bank</span>
        </motion.h2>

        <p className="mt-2 text-xs font-medium tracking-widest text-gray-400">
          EVERY DROP SAVES A LIFE
        </p>

        {/* Loading Text */}
        <div className="mt-6 flex items-center gap-2">
          <motion.div
            className="h-2 w-2 rounded-full bg-red-600"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <motion.span
            className="text-xs font-semibold text-red-600"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            Loading...
          </motion.span>
        </div>

        {/* Bottom Progress Line */}
        <div className="mt-4 h-1 w-36 overflow-hidden rounded-full bg-red-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-red-700 via-red-600 to-rose-600"
            animate={{ x: ["-100%", "150%"] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ width: "60%" }}
          />
        </div>

      </div>
    </div>
  );
};

export default Loading;
