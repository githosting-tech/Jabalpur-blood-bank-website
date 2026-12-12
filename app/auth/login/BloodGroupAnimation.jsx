
// "use client";

// import { motion, useReducedMotion } from "framer-motion";

// const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// export default function BloodGroupAnimation() {
//   const reduceMotion = useReducedMotion();

//   if (reduceMotion) return null;

//   return (
//     <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
//       {/* Falling Blood Groups */}
//       {Array.from({ length: 32 }).map((_, i) => {
//         const bloodGroup = bloodGroups[i % bloodGroups.length];
//         const duration = 7 + (i % 7);
//         const left = (i * 37 + 8) % 100;

//         return (
//           <motion.div
//             key={i}
//             initial={{ y: "-12vh", opacity: 0, rotate: 0 }}
//             animate={{
//               y: "112vh",
//               opacity: [0, 0.7, 0.85, 0.6, 0],
//               x: [0, 12, -10, 8, 0],
//               rotate: [0, 10, -8, 10, 0],
//             }}
//             transition={{
//               duration,
//               delay: -((i * 1.7) % duration),
//               repeat: Infinity,
//               ease: "linear",
//             }}
//             style={{
//               position: "absolute",
//               left: `${left}%`,
//               top: 0,
//             }}
//           >
//             <span className="flex h-10 min-w-10 items-center justify-center rounded-full border border-red-400/40 bg-red-600/20 px-2 text-sm font-extrabold text-red-300 shadow-[0_0_20px_rgba(220,38,38,0.35)] backdrop-blur-sm">
//               {bloodGroup}
//             </span>
//           </motion.div>
//         );
//       })}
//     </div>
//   );
// }



"use client";

import { motion, useReducedMotion } from "framer-motion";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function BloodBackgroundAnimation() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-0 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/donation-camp01.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80" />

      {/* Red Glow */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, 50, 0],
                y: [0, 30, 0],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-red-600/30 blur-[100px]"
      />

      {/* Rose Glow */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                x: [0, -50, 0],
                y: [0, -35, 0],
                scale: [1, 1.2, 1],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-red-500/30 blur-[110px]"
      />

      {/* Middle Red Glow */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                y: [0, -30, 0],
                x: [0, 25, 0],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[40%] top-[20%] h-64 w-64 rounded-full bg-red-500/25 blur-[90px]"
      />

      {/* Falling Blood Groups */}
      {!reduceMotion &&
        Array.from({ length: 32 }).map((_, i) => {
          const duration = 6 + (i % 7);

          return (
            <motion.div
              key={`blood-${i}`}
              initial={{
                y: "-12vh",
                opacity: 0,
                rotate: 0,
              }}
              animate={{
                y: "112vh",
                opacity: [0, 0.7, 0.85, 0.55, 0],
                x: [0, 12, -10, 8, 0],
                rotate: [0, 15, -10, 15, 0],
              }}
              transition={{
                duration,
                delay: -((i * 1.7) % duration),
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                position: "absolute",
                left: `${(i * 37 + 8) % 100}%`,
                top: 0,
              }}
            >
              <span className="flex h-10 min-w-10 items-center justify-center rounded-full border border-red-500/50 bg-red-600/25 px-2 text-sm font-extrabold text-red-400 shadow-[0_0_20px_rgba(220,38,38,0.5)] backdrop-blur-sm">
                {bloodGroups[i % bloodGroups.length]}
              </span>
            </motion.div>
          );
        })}

      {/* Floating Red Particles */}
      {!reduceMotion &&
        Array.from({ length: 18 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            animate={{
              y: [0, -35, 0],
              x: [0, 15, -10, 0],
              opacity: [0.15, 0.6, 0.2],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 4 + (i % 5),
              delay: i * 0.25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              left: `${(i * 43 + 12) % 100}%`,
              top: `${(i * 29 + 10) % 100}%`,
            }}
            className="h-1.5 w-1.5 rounded-full bg-red-500/70 shadow-[0_0_10px_rgba(220,38,38,0.6)]"
          />
        ))}
    </div>
  );
}
