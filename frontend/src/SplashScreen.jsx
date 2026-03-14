import React from "react";
import { motion } from "framer-motion";
import logoVideo from "./assets/logo.mp4";

export default function SplashScreen() {
  return (
    <div className="splashRoot">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="splashCard"
      >
        <video
          src={logoVideo}
          autoPlay
          muted
          playsInline
          className="splashVideo"
        />
        <div className="splashText">Loading RefundGuard Admin...</div>
      </motion.div>
    </div>
  );
}