
// "use client";

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";

// export default function BloodDropAnimation() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#1c0205] via-[#39050b] to-[#100103]">

//       {/* Background Glow */}
//       <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[100px]" />

//       {/* Floating Particles */}
//       {[...Array(12)].map((_, i) => (
//         <motion.span
//           key={i}
//           className="absolute h-1 w-1 rounded-full bg-red-400/50"
//           style={{
//             left: `${10 + i * 7}%`,
//             top: `${15 + (i % 4) * 18}%`,
//           }}
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   y: [0, -25, 0],
//                   opacity: [0.2, 0.8, 0.2],
//                 }
//           }
//           transition={{
//             duration: 3 + (i % 3),
//             repeat: Infinity,
//             delay: i * 0.2,
//           }}
//         />
//       ))}

//       {/* Animation Area */}
//       <div className="relative h-[320px] w-[260px]">

//         {/* Falling Blood Drop */}
//         <motion.div
//           className="absolute left-1/2 top-0 z-20"
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   y: [0, 175, 175, 0],
//                   scale: [1, 1, 0.15, 1],
//                   opacity: [1, 1, 0, 1],
//                 }
//           }
//           transition={{
//             duration: 2.8,
//             repeat: Infinity,
//             times: [0, 0.55, 0.64, 1],
//             ease: ["easeIn", "easeOut", "linear"],
//           }}
//           style={{ x: "-50%" }}
//         >
//           <div className="relative h-[65px] w-[48px]">
//             <svg
//               viewBox="0 0 60 80"
//               className="h-full w-full overflow-visible drop-shadow-[0_0_18px_rgba(255,0,35,0.6)]"
//             >
//               <defs>
//                 <linearGradient id="bloodGradient" x1="0" y1="0" x2="1" y2="1">
//                   <stop offset="0%" stopColor="#ff8585" />
//                   <stop offset="35%" stopColor="#ff1c38" />
//                   <stop offset="75%" stopColor="#b00020" />
//                   <stop offset="100%" stopColor="#65000d" />
//                 </linearGradient>
//               </defs>

//               <path
//                 d="M30 2 C30 2 5 37 5 52 A25 25 0 0 0 55 52 C55 37 30 2 30 2Z"
//                 fill="url(#bloodGradient)"
//               />
//               <ellipse
//                 cx="21"
//                 cy="43"
//                 rx="5"
//                 ry="11"
//                 fill="#ffffff"
//                 opacity="0.35"
//                 transform="rotate(25 21 43)"
//               />
//             </svg>
//           </div>
//         </motion.div>

//         {/* Impact Surface */}
//         <div className="absolute bottom-[68px] left-1/2 h-[3px] w-36 -translate-x-1/2 rounded-full bg-red-500/50 shadow-[0_0_20px_5px_rgba(255,0,30,0.3)]" />

//         {/* Ripple Rings */}
//         {[0, 1, 2].map((i) => (
//           <motion.div
//             key={i}
//             className="absolute bottom-[55px] left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-red-500/80"
//             animate={
//               reduceMotion
//                 ? {}
//                 : {
//                     scaleX: [0.2, 3.8, 5],
//                     scaleY: [0.2, 0.8, 1],
//                     opacity: [0, 0.8, 0],
//                   }
//             }
//             transition={{
//               duration: 1.8,
//               repeat: Infinity,
//               delay: 1.55 + i * 0.2,
//               ease: "easeOut",
//             }}
//           />
//         ))}

//         {/* Splash Particles */}
//         {[0, 1, 2, 3, 4, 5].map((i) => (
//           <motion.span
//             key={i}
//             className="absolute bottom-[68px] left-1/2 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_12px_#ff0033]"
//             animate={
//               reduceMotion
//                 ? {}
//                 : {
//                     x: [0, (i - 2.5) * 17],
//                     y: [0, -25 - (i % 3) * 12, 0],
//                     opacity: [0, 1, 0],
//                     scale: [0.4, 1, 0],
//                   }
//             }
//             transition={{
//               duration: 0.7,
//               repeat: Infinity,
//               delay: 1.55 + i * 0.04,
//             }}
//           />
//         ))}

//         {/* Surface Glow */}
//         <motion.div
//           className="absolute bottom-[62px] left-1/2 h-8 w-24 -translate-x-1/2 rounded-full bg-red-600/20 blur-xl"
//           animate={
//             reduceMotion ? {} : { scaleX: [0.8, 1.8, 0.8], opacity: [0.3, 0.8, 0.3] }
//           }
//           transition={{ duration: 1.8, repeat: Infinity }}
//         />

//         {/* Text */}
//         <div className="absolute -bottom-1 left-1/2 w-full -translate-x-1/2 text-center">
//           <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-400">
//             Every Drop Matters
//           </p>
//           <p className="mt-2 text-[10px] tracking-widest text-red-200/50">
//             ONE DROP · ONE LIFE
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// }





// "use client";

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";

// export default function BloodDropAnimation() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section className="relative flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#1c0205] via-[#39050b] to-[#100103]">

//       {/* Background Glow */}
//       <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[100px]" />

//       {/* Floating Particles */}
//       {[...Array(12)].map((_, i) => (
//         <motion.span
//           key={i}
//           className="absolute h-1 w-1 rounded-full bg-red-400/50"
//           style={{
//             left: `${10 + i * 7}%`,
//             top: `${15 + (i % 4) * 18}%`,
//           }}
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   y: [0, -25, 0],
//                   opacity: [0.2, 0.8, 0.2],
//                 }
//           }
//           transition={{
//             duration: 3 + (i % 3),
//             repeat: Infinity,
//             delay: i * 0.2,
//           }}
//         />
//       ))}

//       {/* Animation Area */}
//       <div className="relative h-[320px] w-[260px]">

//         {/* Falling Blood Drop */}
//         <motion.div
//           className="absolute left-1/2 top-0 z-20"
//           animate={
//             reduceMotion
//               ? {}
//               : {
//                   y: [0, 175, 175, 0],
//                   scale: [1, 1, 0.15, 1],
//                   opacity: [1, 1, 0, 1],
//                 }
//           }
//           transition={{
//             duration: 2.8,
//             repeat: Infinity,
//             times: [0, 0.55, 0.64, 1],
//             ease: ["easeIn", "easeOut", "linear"],
//           }}
//           style={{ x: "-50%" }}
//         >
//           <div className="relative h-[65px] w-[48px]">
//             <svg
//               viewBox="0 0 60 80"
//               className="h-full w-full overflow-visible drop-shadow-[0_0_18px_rgba(255,0,35,0.6)]"
//             >
//               <defs>
//                 <linearGradient id="bloodGradient" x1="0" y1="0" x2="1" y2="1">
//                   <stop offset="0%" stopColor="#ff8585" />
//                   <stop offset="35%" stopColor="#ff1c38" />
//                   <stop offset="75%" stopColor="#b00020" />
//                   <stop offset="100%" stopColor="#65000d" />
//                 </linearGradient>
//               </defs>

//               <path
//                 d="M30 2 C30 2 5 37 5 52 A25 25 0 0 0 55 52 C55 37 30 2 30 2Z"
//                 fill="url(#bloodGradient)"
//               />
//               <ellipse
//                 cx="21"
//                 cy="43"
//                 rx="5"
//                 ry="11"
//                 fill="#ffffff"
//                 opacity="0.35"
//                 transform="rotate(25 21 43)"
//               />
//             </svg>
//           </div>
//         </motion.div>

//         {/* Impact Surface */}
//         <div className="absolute bottom-[68px] left-1/2 h-[3px] w-36 -translate-x-1/2 rounded-full bg-red-500/50 shadow-[0_0_20px_5px_rgba(255,0,30,0.3)]" />

//         {/* Ripple Rings */}
//         {[0, 1, 2].map((i) => (
//           <motion.div
//             key={i}
//             className="absolute bottom-[55px] left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-red-500/80"
//             animate={
//               reduceMotion
//                 ? {}
//                 : {
//                     scaleX: [0.2, 3.8, 5],
//                     scaleY: [0.2, 0.8, 1],
//                     opacity: [0, 0.8, 0],
//                   }
//             }
//             transition={{
//               duration: 1.8,
//               repeat: Infinity,
//               delay: 1.55 + i * 0.2,
//               ease: "easeOut",
//             }}
//           />
//         ))}

//         {/* Splash Particles */}
//         {[0, 1, 2, 3, 4, 5].map((i) => (
//           <motion.span
//             key={i}
//             className="absolute bottom-[68px] left-1/2 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_12px_#ff0033]"
//             animate={
//               reduceMotion
//                 ? {}
//                 : {
//                     x: [0, (i - 2.5) * 17],
//                     y: [0, -25 - (i % 3) * 12, 0],
//                     opacity: [0, 1, 0],
//                     scale: [0.4, 1, 0],
//                   }
//             }
//             transition={{
//               duration: 0.7,
//               repeat: Infinity,
//               delay: 1.55 + i * 0.04,
//             }}
//           />
//         ))}

//         {/* Surface Glow */}
//         <motion.div
//           className="absolute bottom-[62px] left-1/2 h-8 w-24 -translate-x-1/2 rounded-full bg-red-600/20 blur-xl"
//           animate={
//             reduceMotion ? {} : { scaleX: [0.8, 1.8, 0.8], opacity: [0.3, 0.8, 0.3] }
//           }
//           transition={{ duration: 1.8, repeat: Infinity }}
//         />

//         {/* Text */}
//         <div className="absolute -bottom-1 left-1/2 w-full -translate-x-1/2 text-center">
//           <p className="text-xs font-semibold uppercase tracking-[0.35em] text-red-400">
//             Every Drop Matters
//           </p>
//           <p className="mt-2 text-[10px] tracking-widest text-red-200/50">
//             ONE DROP · ONE LIFE
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// }



"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BloodCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [drops, setDrops] = useState([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const handleClick = (e) => {
      const id = Date.now() + Math.random();

      setDrops((prev) => [
        ...prev,
        { id, x: e.clientX, y: e.clientY },
      ]);

      setTimeout(() => {
        setDrops((prev) => prev.filter((drop) => drop.id !== id));
      }, 1000);
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Blood Drop Cursor */}
      {visible && (
        <motion.div
          className="fixed left-0 top-0"
          animate={{
            x: position.x,
            y: position.y,
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 35,
            mass: 0.25,
          }}
          style={{ translateX: "-50%", translateY: "-50%" }}
        >
          <svg
            width="30"
            height="38"
            viewBox="0 0 60 80"
            className="overflow-visible drop-shadow-[0_0_10px_rgba(255,0,30,0.7)]"
          >
            <defs>
              <linearGradient id="cursorBlood" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff9999" />
                <stop offset="40%" stopColor="#ff1744" />
                <stop offset="100%" stopColor="#8b0000" />
              </linearGradient>
            </defs>

            <path
              d="M30 2 C30 2 5 37 5 52 A25 25 0 0 0 55 52 C55 37 30 2 30 2Z"
              fill="url(#cursorBlood)"
            />

            <ellipse
              cx="21"
              cy="43"
              rx="5"
              ry="11"
              fill="white"
              opacity="0.4"
              transform="rotate(25 21 43)"
            />
          </svg>
        </motion.div>
      )}

      {/* Click Blood Splash */}
      <AnimatePresence>
        {drops.map((drop) => (
          <motion.div
            key={drop.id}
            className="fixed"
            style={{
              left: drop.x,
              top: drop.y,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 1, scale: 0.2 }}
            animate={{ opacity: 0, scale: 1.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Ripple */}
            <div className="absolute -left-5 -top-5 h-10 w-10 rounded-full border-2 border-red-500 shadow-[0_0_15px_#ff0033]" />

            {/* Splash Drops */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const angle = (i * Math.PI) / 4;
              const x = Math.cos(angle) * 27;
              const y = Math.sin(angle) * 27;

              return (
                <motion.span
                  key={i}
                  className="absolute left-0 top-0 h-2 w-2 rounded-full bg-red-600 shadow-[0_0_10px_#ff0033]"
                  animate={{
                    x,
                    y,
                    opacity: [1, 0],
                    scale: [1, 0.2],
                  }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                />
              );
            })}

            {/* Center Blood Drop */}
            <div className="absolute -left-2 -top-3 h-5 w-4 rounded-full bg-gradient-to-br from-red-400 via-red-600 to-red-950 shadow-[0_0_15px_rgba(255,0,30,0.8)]" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

