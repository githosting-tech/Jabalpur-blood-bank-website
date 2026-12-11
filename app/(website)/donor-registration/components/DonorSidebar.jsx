"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaTint,
  FaUsers,
  FaShieldAlt,
  FaCheckCircle,
  FaHandHoldingHeart,
  FaHeart,
  FaHospital,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";

export default function DonorSidebar() {
  const benefits = [
    {
      icon: FaCalendarAlt,
      title: "Donation Camp Updates",
      text: "Stay informed about upcoming camps.",
    },
    {
      icon: FaTint,
      title: "Blood Requests",
      text: "Get relevant donation requests.",
    },
    {
      icon: FaUsers,
      title: "Donor Community",
      text: "Join our life-saving community.",
    },
    {
      icon: FaShieldAlt,
      title: "Medical Guidance",
      text: "Receive information from our team.",
    },
  ];

  return (
    <aside className="space-y-5">

      {/* Impact Card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-rose-500 p-6 text-white shadow-xl shadow-red-200/50"
      >
        <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border-[25px] border-white/10" />

        <div className="relative">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
            <FaHandHoldingHeart />
          </div>

          <h3 className="mt-5 text-xl font-black">
            Every Drop Matters.
          </h3>

          <p className="mt-3 text-xs leading-6 text-red-100">
            Your willingness to donate can bring hope to patients
            and families during difficult moments.
          </p>

          <div className="mt-6 flex items-center gap-2 border-t border-white/20 pt-5">
            <FaHeart className="text-red-200" />
            <span className="text-xs font-bold">
              Be Someone's Lifesaver
            </span>
          </div>
        </div>
      </motion.div>

      {/* Benefits Card */}
      <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
        <h3 className="mb-5 flex items-center gap-2 text-sm font-black text-slate-900">
          <FaCheckCircle className="text-red-600" />
          Why Register With Us?
        </h3>

        {benefits.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="mb-4 flex items-start gap-3 last:mb-0"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-red-600">
                <Icon />
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-800">
                  {item.title}
                </h4>

                <p className="mt-1 text-[11px] leading-5 text-slate-500">
                  {item.text}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Help Card */}
      <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-rose-50 to-white p-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600">
          <FaHospital />
        </div>

        <h3 className="mt-4 text-sm font-black text-slate-900">
          Need Registration Help?
        </h3>

        <p className="mt-2 text-xs leading-6 text-slate-500">
          Our blood bank team is available to help you with
          registration and donation-related queries.
        </p>

        <a
          href="tel:+919575300110"
          className="mt-4 inline-flex items-center gap-2 text-xs font-black text-red-700 hover:text-red-900"
        >
          <FaPhoneAlt />
          Contact Our Team
          <FaArrowRight />
        </a>
      </div>

      {/* Trust Card */}
      <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-100 bg-white p-4">
        <FaShieldAlt className="text-xl text-emerald-600" />

        <div>
          <p className="text-xs font-bold text-slate-800">
            Privacy Matters
          </p>

          <p className="text-[10px] text-slate-500">
            Your details deserve secure handling.
          </p>
        </div>
      </div>
    </aside>
  );
}