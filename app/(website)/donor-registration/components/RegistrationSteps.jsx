"use client";

import React from "react";
import { motion } from "framer-motion";
import { Droplet, HeartPulse } from "lucide-react";
import { FaCheck } from "react-icons/fa";

export default function RegistrationSteps({
  steps,
  step,
  goToStep,
}) {
  return (
    <aside className="border-b border-red-100 bg-gradient-to-b from-red-50 via-white to-rose-50 p-4 sm:p-5 md:border-b-0 md:border-r">

      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-rose-600 text-white shadow-md">
          <Droplet className="h-5 w-5 fill-white" />
        </span>

        <div>
          <p className="text-[9px] font-bold tracking-[0.12em] text-red-700">
            JABALPUR BLOOD BANK
          </p>

          <h3 className="text-sm font-extrabold text-red-900">
            Registration Steps
          </h3>
        </div>
      </div>

      <div className="mb-4 h-px bg-red-100" />

      <nav
        aria-label="Registration steps"
        className="grid grid-cols-2 gap-2 md:grid-cols-1"
      >
        {steps.map((item, index) => {
          const Icon = item.icon;
          const active = step === index;
          const completed = step > index;

          return (
            <motion.button
              key={item.title}
              type="button"
              onClick={() => goToStep(index)}
              disabled={index > step}
              whileHover={{ y: active ? -2 : 0 }}
              className={`flex min-w-0 items-center gap-2 rounded-xl border p-3 text-left transition-all ${
                active
                  ? "border-red-200 bg-white text-red-700 shadow-md shadow-red-100"
                  : completed
                    ? "border-red-100 bg-red-50 text-red-700"
                    : "border-transparent text-slate-400 opacity-70"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  active
                    ? "bg-gradient-to-br from-red-600 to-rose-600 text-white"
                    : completed
                      ? "bg-red-100 text-red-700"
                      : "bg-white text-slate-400"
                }`}
              >
                {completed ? (
                  <FaCheck />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
              </span>

              <span className="min-w-0">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-red-600">
                  Step 0{index + 1}
                </span>

                <span className="block text-[11px] font-bold leading-snug">
                  {item.short}
                </span>
              </span>
            </motion.button>
          );
        })}
      </nav>

      <div className="mt-5 hidden rounded-xl border border-red-100 bg-white/80 p-3 md:block">
        <div className="flex items-center gap-2 text-red-700">
          <HeartPulse className="h-5 w-5" />

          <span className="text-xs font-bold">
            Every drop counts
          </span>
        </div>

        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
          A few details can help us coordinate your donation.
        </p>
      </div>
    </aside>
  );
}