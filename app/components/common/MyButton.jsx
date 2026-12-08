
"use client";

import React from "react";
import { motion } from "framer-motion";

const MyButton = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  disabled = false,
  fullWidth = false,
  className = "",
}) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-500/20 hover:shadow-red-500/30",
    secondary:
      "bg-white text-red-600 border border-red-200 hover:bg-red-50",
    outline:
      "border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white",
    dark:
      "bg-slate-900 text-white hover:bg-slate-800",
    success:
      "bg-emerald-600 text-white hover:bg-emerald-700",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.03 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl font-semibold
        transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {Icon && iconPosition === "left" && <Icon size={18} />}
      
      {children}

      {Icon && iconPosition === "right" && <Icon size={18} />}
    </motion.button>
  );
};

export default MyButton;
