import React from "react";
import { motion } from "framer-motion";
import logoVideo from "./assets/logo.mp4";

export default function SplashScreen() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <video src={logoVideo} autoPlay muted playsInline className="w-[320px] md:w-[420px] rounded-2xl shadow-2xl" />
        <div className="text-center text-white/70 text-sm mt-4">Loading Admin Console...</div>
      </motion.div>
    </div>
  );
}