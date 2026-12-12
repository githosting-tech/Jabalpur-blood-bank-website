
"use client";

import React from "react";
import { motion } from "framer-motion";

const CharacterCard = ({
  title = "Rosetta",
  subtitle = "Movie Tinkerbell",
  image = "/images/logo.png",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.04 }}
      transition={{ duration: 0.35 }}
      className="relative w-[180px] h-[220px] group cursor-pointer"
    >
      {/* Character Image */}
      <motion.img
        src={image}
        alt={title}
        className="absolute z-20 w-[145px] h-[145px] object-contain
        -top-12 right-0 drop-shadow-xl"
        whileHover={{ y: -8, rotate: -5 }}
        transition={{ duration: 0.4 }}
      />

      {/* Card Background */}
      <div
        className="absolute bottom-0 left-0 w-full h-[170px]
        overflow-hidden rounded-[20px]
        bg-gradient-to-br from-rose-400 via-red-500 to-red-700
        border border-white/30 shadow-xl"
      >
        {/* Background Glow */}
        <div className="absolute -right-10 -top-10 w-32 h-32
          rounded-full bg-white/15 blur-2xl" />

        {/* Card Content */}
        <div className="absolute bottom-5 left-4 z-10">
          <h3 className="text-white text-xl font-extrabold tracking-tight">
            {title}
          </h3>
          <p className="text-white/80 text-[11px] font-medium mt-1">
            {subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default CharacterCard;
