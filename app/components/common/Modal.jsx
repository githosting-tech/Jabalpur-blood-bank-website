
// "use client";

// import { X } from "lucide-react";
// import { AnimatePresence, motion } from "framer-motion";

// export default function Modal({
//   isOpen,
//   onClose,
//   title,
//   subtitle,
//   children,
//   maxWidth = "max-w-3xl",
// }) {
//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-950/50 p-3 backdrop-blur-sm">

//           <motion.div
//             initial={{ opacity: 0, scale: 0.95, y: 20 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.95, y: 20 }}
//             transition={{ duration: 0.2 }}
//             onClick={(e) => e.stopPropagation()}
//             className={`flex max-h-[92vh] w-full ${maxWidth} flex-col overflow-hidden rounded-2xl bg-white shadow-2xl`}
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between bg-gradient-to-r from-red-600 via-red-600 to-rose-600 px-5 py-4 text-white">
//               <div>
//                 <h2 className="text-lg font-bold">{title}</h2>
//                 {subtitle && (
//                   <p className="mt-0.5 text-xs text-red-100">
//                     {subtitle}
//                   </p>
//                 )}
//               </div>

//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="rounded-lg p-2 transition hover:bg-white/20"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             {/* Body */}
//             <div className="overflow-y-auto">
//               {children}
//             </div>
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   );
// }



"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  size = "lg",
}) {
  const sizes = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-6xl",
  };

  // ESC key + Body Scroll Lock
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] isolate flex items-center justify-center p-3 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 z-0 bg-slate-950/55 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.94,
              y: 25,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 15,
            }}
            transition={{
              duration: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className={`
              relative z-10 flex max-h-[92vh] w-full
              ${sizes[size] || sizes.lg}
              flex-col overflow-hidden rounded-2xl
              border border-rose-100 bg-white
              shadow-[0_25px_70px_rgba(0,0,0,0.28)]
            `}
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-3 bg-gradient-to-r from-red-600 via-red-600 to-rose-500 px-4 py-3.5 text-white sm:px-5 sm:py-4">
              <div className="min-w-0">
                <h2 className="truncate text-base font-bold tracking-tight sm:text-lg">
                  {title}
                </h2>

                {subtitle && (
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-4 text-white/80 sm:text-xs">
                    {subtitle}
                  </p>
                )}
              </div>

              {/* Close Button */}
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.08, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/25"
              >
                <FiX size={18} />
              </motion.button>
            </div>

            {/* Body */}
            <div className="min-h-0 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
