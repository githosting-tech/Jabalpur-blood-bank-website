"use client";

import React from "react";
import { FaHeart, FaTint } from "react-icons/fa";

export default function DonorRegistrationCard({ children }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-red-100/80 bg-white shadow-[0_20px_70px_-25px_rgba(190,24,40,0.17)]">

      {/* Registration Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-red-700 via-red-600 to-rose-500 px-6 py-7 text-white sm:px-9">

        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />

        <div className="relative flex items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em]">
              <FaHeart />
              Save Lives
            </span>

            <h2 className="mt-1 text-xl font-black sm:text-2xl">
              Donor Registration
            </h2>

            <p className="mt-2 text-xs text-red-100 sm:text-sm">
              Complete all four steps to register.
            </p>
          </div>

          <div className="hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl sm:flex">
            <FaTint />
          </div>
        </div>
      </div>

      {/* Registration Content */}
      {children}
    </div>
  );
}