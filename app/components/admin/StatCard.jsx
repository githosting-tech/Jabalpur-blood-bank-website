
// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import { TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";

// const StatCard = ({
//   title = "Total Records",
//   value = "0",
//   icon: Icon,
//   color = "red",
//   trend,
//   trendLabel = "vs last month",
//   description,
//   index = 0,
//   onClick,
// }) => {
//   const themes = {
//     red: {
//       icon: "bg-red-50 text-red-600",
//       accent: "bg-red-500",
//       hover: "hover:border-red-200",
//     },
//     rose: {
//       icon: "bg-rose-50 text-rose-600",
//       accent: "bg-rose-500",
//       hover: "hover:border-rose-200",
//     },
//     orange: {
//       icon: "bg-orange-50 text-orange-600",
//       accent: "bg-orange-500",
//       hover: "hover:border-orange-200",
//     },
//     green: {
//       icon: "bg-green-50 text-green-600",
//       accent: "bg-green-500",
//       hover: "hover:border-green-200",
//     },
//     blue: {
//       icon: "bg-blue-50 text-blue-600",
//       accent: "bg-blue-500",
//       hover: "hover:border-blue-200",
//     },
//     purple: {
//       icon: "bg-purple-50 text-purple-600",
//       accent: "bg-purple-500",
//       hover: "hover:border-purple-200",
//     },
//   };

//   const theme = themes[color] || themes.red;

//   const isPositive =
//     typeof trend === "string"
//       ? !trend.trim().startsWith("-")
//       : Number(trend) >= 0;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 18 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.4, delay: index * 0.08 }}
//       whileHover={{ y: -4 }}
//       onClick={onClick}
//       className={`relative bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden ${theme.hover} ${
//         onClick ? "cursor-pointer" : ""
//       }`}
//     >
//       {/* TOP */}
//       <div className="flex items-start justify-between gap-3">
//         <div className="min-w-0">
//           <p className="text-xs sm:text-sm font-medium text-gray-500">
//             {title}
//           </p>

//           <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2 tracking-tight">
//             {value}
//           </h3>

//           {description && (
//             <p className="text-xs text-gray-400 mt-1">
//               {description}
//             </p>
//           )}
//         </div>

//         {Icon && (
//           <div
//             className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${theme.icon}`}
//           >
//             <Icon size={22} strokeWidth={2} />
//           </div>
//         )}
//       </div>

//       {/* BOTTOM */}
//       {(trend !== undefined && trend !== null || onClick) && (
//         <div className="flex items-center justify-between gap-2 mt-5 pt-3 border-t border-gray-50">
//           {trend !== undefined && trend !== null ? (
//             <div className="flex items-center gap-1.5">
//               <span
//                 className={`inline-flex items-center gap-1 text-xs font-bold ${
//                   isPositive ? "text-green-600" : "text-red-600"
//                 }`}
//               >
//                 {isPositive ? (
//                   <TrendingUp size={14} />
//                 ) : (
//                   <TrendingDown size={14} />
//                 )}
//                 {String(trend).replace(/^[+]/, "")}
//               </span>

//               <span className="text-[11px] text-gray-400">
//                 {trendLabel}
//               </span>
//             </div>
//           ) : (
//             <span className="text-xs text-gray-400">
//               {description || "Overview"}
//             </span>
//           )}

//           {onClick && (
//             <ArrowUpRight
//               size={16}
//               className="text-gray-400"
//             />
//           )}
//         </div>
//       )}

//       {/* BOTTOM ACCENT */}
//       <div
//         className={`absolute bottom-0 left-0 h-[3px] w-0 group-hover:w-full transition-all ${theme.accent}`}
//       />
//     </motion.div>
//   );
// };

// export default StatCard;


// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import {
//   TrendingUp,
//   TrendingDown,
//   ArrowUpRight,
// } from "lucide-react";

// const StatCard = ({
//   title = "Total Records",
//   value = "0",
//   icon: Icon,
//   color = "red",
//   trend,
//   trendLabel = "vs last month",
//   description,
//   index = 0,
//   onClick,
// }) => {
//   const themes = {
//     red: {
//       icon: "from-red-500 to-rose-600",
//       accent: "bg-red-500",
//       hover: "hover:border-red-200",
//     },
//     rose: {
//       icon: "from-rose-500 to-pink-600",
//       accent: "bg-rose-500",
//       hover: "hover:border-rose-200",
//     },
//     orange: {
//       icon: "from-orange-400 to-red-500",
//       accent: "bg-orange-500",
//       hover: "hover:border-orange-200",
//     },
//     green: {
//       icon: "from-emerald-400 to-green-600",
//       accent: "bg-green-500",
//       hover: "hover:border-green-200",
//     },
//     blue: {
//       icon: "from-red-500 to-rose-600",
//       accent: "bg-rose-500",
//       hover: "hover:border-rose-200",
//     },
//     purple: {
//       icon: "from-pink-500 to-rose-600",
//       accent: "bg-pink-500",
//       hover: "hover:border-pink-200",
//     },
//   };

//   const theme = themes[color] || themes.red;

//   const hasTrend = trend !== undefined && trend !== null;

//   const isPositive =
//     typeof trend === "string"
//       ? !trend.trim().startsWith("-")
//       : Number(trend) >= 0;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 12 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{
//         duration: 0.35,
//         delay: index * 0.06,
//         ease: "easeOut",
//       }}
//       whileHover={{ y: -3 }}
//       whileTap={onClick ? { scale: 0.98 } : undefined}
//       onClick={onClick}
//       className={`group relative overflow-hidden rounded-xl border border-gray-100 bg-white p-3.5 sm:p-4 shadow-sm hover:shadow-md transition-all duration-300 ${theme.hover} ${
//         onClick ? "cursor-pointer" : ""
//       }`}
//     >
//       {/* TOP CONTENT */}
//       <div className="flex items-center justify-between gap-2.5">
//         <div className="min-w-0">
//           <p className="text-[11px] sm:text-xs font-semibold text-gray-500 truncate">
//             {title}
//           </p>

//           <h3 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
//             {value}
//           </h3>

//           {description && (
//             <p className="mt-0.5 text-[10px] text-gray-400 truncate">
//               {description}
//             </p>
//           )}
//         </div>

//         {Icon && (
//           <motion.div
//             whileHover={{ rotate: 8, scale: 1.08 }}
//             transition={{ duration: 0.2 }}
//             className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${theme.icon} text-white shadow-md shadow-rose-500/15`}
//           >
//             <Icon size={18} strokeWidth={2.2} />
//           </motion.div>
//         )}
//       </div>

//       {/* BOTTOM CONTENT */}
//       {(hasTrend || onClick) && (
//         <div className="mt-3 flex items-center justify-between gap-2 border-t border-gray-100 pt-2.5">
//           {hasTrend ? (
//             <div className="flex min-w-0 items-center gap-1">
//               <span
//                 className={`inline-flex shrink-0 items-center gap-0.5 text-[10px] font-bold ${
//                   isPositive ? "text-green-600" : "text-red-600"
//                 }`}
//               >
//                 {isPositive ? (
//                   <TrendingUp size={12} />
//                 ) : (
//                   <TrendingDown size={12} />
//                 )}
//                 {String(trend).replace(/^[+]/, "")}
//               </span>

//               <span className="truncate text-[10px] text-gray-400">
//                 {trendLabel}
//               </span>
//             </div>
//           ) : (
//             <span className="text-[10px] text-gray-400">
//               {description || "Overview"}
//             </span>
//           )}

//           {onClick && (
//             <ArrowUpRight
//               size={14}
//               className="shrink-0 text-rose-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//             />
//           )}
//         </div>
//       )}

//       {/* HOVER ACCENT */}
//       <div
//         className={`absolute bottom-0 left-0 h-[2px] w-0 ${theme.accent} transition-all duration-300 group-hover:w-full`}
//       />
//     </motion.div>
//   );
// };

// export default StatCard;



// "use client";

// import React from "react";
// import { motion } from "framer-motion";
// import {
//   TrendingUp,
//   TrendingDown,
//   ArrowUpRight,
// } from "lucide-react";

// const StatCard = ({
//   title = "Total Records",
//   value = "0",
//   icon: Icon,
//   color = "red",
//   trend,
//   trendLabel = "vs last month",
//   description,
//   index = 0,
//   onClick,
// }) => {
//   const themes = {
//     red: {
//       text: "text-red-600",
//       watermark: "text-red-500",
//       border: "hover:border-red-200",
//       accent: "from-red-600 to-rose-500",
//     },
//     rose: {
//       text: "text-rose-600",
//       watermark: "text-rose-500",
//       border: "hover:border-rose-200",
//       accent: "from-rose-500 to-pink-500",
//     },
//     orange: {
//       text: "text-rose-600",
//       watermark: "text-rose-500",
//       border: "hover:border-rose-200",
//       accent: "from-red-500 to-rose-500",
//     },
//     green: {
//       text: "text-red-600",
//       watermark: "text-red-500",
//       border: "hover:border-red-200",
//       accent: "from-red-600 to-rose-500",
//     },
//     blue: {
//       text: "text-rose-600",
//       watermark: "text-rose-500",
//       border: "hover:border-rose-200",
//       accent: "from-rose-500 to-pink-500",
//     },
//     purple: {
//       text: "text-pink-600",
//       watermark: "text-pink-500",
//       border: "hover:border-pink-200",
//       accent: "from-pink-500 to-rose-500",
//     },
//   };

//   const theme = themes[color] || themes.red;
//   const hasTrend = trend !== undefined && trend !== null;

//   const isPositive =
//     typeof trend === "string"
//       ? !trend.trim().startsWith("-")
//       : Number(trend) >= 0;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.3, delay: index * 0.05 }}
//       whileHover={{ y: -2 }}
//       onClick={onClick}
//       className={`group relative overflow-hidden rounded-xl border border-red-50 bg-white px-3.5 py-3 shadow-sm hover:shadow-md transition-all duration-300 ${theme.border} ${
//         onClick ? "cursor-pointer" : ""
//       }`}
//     >
//       {/* WATERMARK ICON */}
//       {Icon && (
//         <Icon
//           size={68}
//           strokeWidth={1.4}
//           className={`absolute -right-2 -bottom-3 ${theme.watermark} opacity-[0.07] pointer-events-none transition-all duration-300 group-hover:scale-110 group-hover:opacity-[0.12]`}
//         />
//       )}

//       {/* CARD CONTENT */}
//       <div className="relative z-10">
//         <p className="text-[11px] font-semibold text-gray-500">
//           {title}
//         </p>

//         <div className="mt-1 flex items-center justify-between">
//           <h3 className="text-xl font-bold tracking-tight text-gray-900">
//             {value}
//           </h3>

//           {onClick && (
//             <ArrowUpRight
//               size={15}
//               className="text-rose-400 opacity-0 transition-all group-hover:opacity-100"
//             />
//           )}
//         </div>

//         {description && (
//           <p className="mt-0.5 text-[10px] text-gray-400">
//             {description}
//           </p>
//         )}

//         {hasTrend && (
//           <div className="mt-2 flex items-center gap-1">
//             <span
//               className={`flex items-center gap-0.5 text-[10px] font-bold ${
//                 isPositive ? "text-green-600" : "text-red-600"
//               }`}
//             >
//               {isPositive ? (
//                 <TrendingUp size={11} />
//               ) : (
//                 <TrendingDown size={11} />
//               )}
//               {String(trend).replace(/^\+/, "")}
//             </span>

//             <span className="text-[10px] text-gray-400">
//               {trendLabel}
//             </span>
//           </div>
//         )}
//       </div>

//       {/* BOTTOM GRADIENT LINE */}
//       <div
//         className={`absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r ${theme.accent} transition-all duration-300 group-hover:w-full`}
//       />
//     </motion.div>
//   );
// };

// export default StatCard;




"use client";

import React from "react";
import { motion } from "framer-motion";

const StatCard = ({
  title = "Total Records",
  value = "0",
  icon: Icon,
  color = "red",
  trend,
  trendLabel = "vs last month",
  description,
  index = 0,
  onClick,
}) => {
  const themes = {
    red: {
      background: "from-white via-red-50 to-rose-100/80",
      text: "text-red-700",
      label: "text-red-700/75",
      watermark: "text-red-500/[0.08]",
      icon: "from-red-500 to-rose-400",
      border: "border-red-100/80 hover:border-red-200",
    },
    rose: {
      background: "from-white via-rose-50 to-pink-100/80",
      text: "text-rose-700",
      label: "text-rose-700/75",
      watermark: "text-rose-500/[0.09]",
      icon: "from-rose-500 to-pink-400",
      border: "border-rose-100/80 hover:border-rose-200",
    },
    orange: {
      background: "from-white via-red-50 to-rose-100/80",
      text: "text-red-700",
      label: "text-red-700/75",
      watermark: "text-red-500/[0.08]",
      icon: "from-red-500 to-rose-400",
      border: "border-red-100/80 hover:border-red-200",
    },
    green: {
      background: "from-white via-rose-50 to-pink-100/80",
      text: "text-rose-700",
      label: "text-rose-700/75",
      watermark: "text-rose-500/[0.08]",
      icon: "from-rose-500 to-pink-400",
      border: "border-rose-100/80 hover:border-rose-200",
    },
    blue: {
      background: "from-white via-red-50 to-rose-100/80",
      text: "text-red-700",
      label: "text-red-700/75",
      watermark: "text-red-500/[0.08]",
      icon: "from-red-500 to-rose-400",
      border: "border-red-100/80 hover:border-red-200",
    },
    purple: {
      background: "from-white via-pink-50 to-rose-100/80",
      text: "text-rose-700",
      label: "text-rose-700/75",
      watermark: "text-pink-500/[0.08]",
      icon: "from-pink-500 to-rose-400",
      border: "border-pink-100/80 hover:border-pink-200",
    },
  };

  const theme = themes[color] || themes.red;

  const hasTrend = trend !== undefined && trend !== null;

  const isPositive =
    typeof trend === "string"
      ? !trend.trim().startsWith("-")
      : Number(trend) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      whileHover={{ y: -3 }}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border bg-gradient-to-br p-3 shadow-sm transition-all duration-300 hover:shadow-md sm:p-3.5 ${
        theme.background
      } ${theme.border} ${onClick ? "cursor-pointer" : ""}`}
    >
      {/* WATERMARK ICON */}
      {Icon && (
        <Icon
          size={62}
          strokeWidth={1.2}
          className={`pointer-events-none absolute -bottom-3 -right-2 rotate-[-12deg] ${theme.watermark} transition-transform duration-500 group-hover:scale-110`}
        />
      )}

      {/* CARD CONTENT */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className={`text-[11px] font-medium sm:text-xs ${theme.label}`}>
            {title}
          </p>

          <h2 className={`mt-1.5 text-xl font-bold tracking-tight sm:text-2xl ${theme.text}`}>
            {value}
          </h2>

          {description && (
            <p className="mt-1 text-[10px] text-gray-500">
              {description}
            </p>
          )}

          {/* {hasTrend && (
            <p className="mt-1.5 flex items-center gap-1 text-[10px]">
              <span className={`font-bold ${isPositive ? "text-green-600" : "text-red-600"}`}>
                {String(trend).replace(/^\+/, "")}
              </span>
              <span className="text-gray-500">{trendLabel}</span>
            </p>
          )} */}
        </div>

        {/* ICON BADGE */}
        {Icon && (
          <div className={`shrink-0 rounded-lg bg-gradient-to-br ${theme.icon} p-2 text-white shadow-sm shadow-red-200`}>
            <Icon size={17} strokeWidth={2} />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;



