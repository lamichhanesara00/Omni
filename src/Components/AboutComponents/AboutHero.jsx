import React from "react";
import { motion } from "framer-motion";
import WhoAreWe from "./WhoAreWe";

export default function AboutHero() {
  return (
    <div className="relative">
      {/* Hero Section with Background Image and Dark Overlay */}
      <div
        className="w-full h-[70vh] bg-center bg-cover flex items-center justify-center relative"
        style={{
          backgroundImage: "url('/images/AboutusHero.jpg')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        {/* Animated Title and Description */}
        <div className="relative z-20 text-white text-center px-4">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold drop-shadow-lg leading-snug"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.6,
              delay: 0.3,
              ease: "easeInOut",
            }}
          >
            <span className="text-[#FF6B00]">About</span>{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-yellow-400 bg-clip-text text-transparent">
              Omni Global
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 text-base md:text-xl font-medium leading-relaxed max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.8,
              delay: 0.6,
              ease: "easeInOut",
            }}
          >
            <span className="font-semibold text-white">
              Omni Global
            </span>{" "}
            helps Nepalese students achieve their dreams of studying abroad, offering expert assistance in{" "}
            <span className="text-[#00B3E6] font-semibold">admissions</span>,{" "}
            <span className="text-[#00FFBB] font-semibold">documentation</span>, and{" "}
            <span className="text-[#FF66C4] font-semibold">visa processing</span>{" "}
            for destinations like{" "}
            <span className="text-[#FF6B00] font-bold">Japan</span>,{" "}
            <span className="text-[#FFBB00] font-bold">Korea</span>,{" "}
            <span className="text-[#00C2FF] font-bold">Finland</span>, and{" "}
            <span className="text-[#8B5CF6] font-bold">Cyprus</span>.
          </motion.p>
        </div>
      </div>

      {/* Additional About Section */}
      <WhoAreWe />
    </div>
  );
}
