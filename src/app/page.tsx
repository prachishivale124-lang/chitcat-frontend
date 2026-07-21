"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Flower2 } from "lucide-react";
import { useState, useEffect } from "react";

const PETAL_CONFIG = [
  { id: 1, startX: "10vw", endX: "30vw", scale: 0.8, duration: 16, delay: 0 },
  { id: 2, startX: "80vw", endX: "50vw", scale: 0.6, duration: 20, delay: 1.5 },
  { id: 3, startX: "40vw", endX: "70vw", scale: 0.9, duration: 18, delay: 3 },
  { id: 4, startX: "60vw", endX: "20vw", scale: 0.7, duration: 22, delay: 4.5 },
  { id: 5, startX: "20vw", endX: "80vw", scale: 0.5, duration: 24, delay: 6 },
  { id: 6, startX: "70vw", endX: "40vw", scale: 1.0, duration: 19, delay: 7.5 },
  { id: 7, startX: "15vw", endX: "45vw", scale: 0.8, duration: 17, delay: 2 },
  { id: 8, startX: "85vw", endX: "55vw", scale: 0.7, duration: 21, delay: 3.5 },
  { id: 9, startX: "35vw", endX: "65vw", scale: 0.6, duration: 19, delay: 5 },
  { id: 10, startX: "55vw", endX: "25vw", scale: 0.9, duration: 23, delay: 6.5 },
  { id: 11, startX: "5vw", endX: "35vw", scale: 0.5, duration: 25, delay: 8 },
  { id: 12, startX: "95vw", endX: "65vw", scale: 1.0, duration: 20, delay: 1 },
  { id: 13, startX: "45vw", endX: "75vw", scale: 0.7, duration: 18, delay: 2.5 },
  { id: 14, startX: "25vw", endX: "55vw", scale: 0.8, duration: 22, delay: 4 },
  { id: 15, startX: "75vw", endX: "15vw", scale: 0.6, duration: 24, delay: 5.5 },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-[#FADADD] via-[#F8C8DC] to-[#F9D5E5] dark:from-[#301934] dark:via-[#420C20] dark:to-[#190f14]">
      {/* Floating Petals Background Animation */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {PETAL_CONFIG.map((config) => (
            <motion.div
              key={`home-petal-${config.id}`}
              className="absolute opacity-40"
              initial={{ 
                y: "-10vh", 
                x: config.startX, 
                rotate: 0,
                scale: config.scale
              }}
              animate={{ 
                y: "110vh", 
                x: config.endX,
                rotate: 360 
              }}
              transition={{ 
                duration: config.duration, 
                repeat: Infinity, 
                ease: "linear",
                delay: config.delay
              }}
            >
              <Flower2 className="text-white dark:text-[#FFB6C1] w-6 h-6" />
            </motion.div>
          ))}
        </div>
      )}

      <motion.div 
        className="z-10 flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8 glass p-8 sm:p-12 max-w-lg w-[calc(100%-2rem)] mx-4"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.div
          initial={{ scale: 0.5, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            type: "spring",
            stiffness: 100,
            damping: 15,
            delay: 0.2 
          }}
          className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/40 dark:bg-black/40 shadow-xl border border-white/50 backdrop-blur-md"
        >
          <Flower2 className="w-10 h-10 sm:w-12 sm:h-12 text-[#420C20] dark:text-[#F8C8DC]" />
          <motion.div 
            className="absolute top-0 right-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37]" />
          </motion.div>
        </motion.div>
        
        <div className="space-y-3 sm:space-y-4">
          <h1 className="text-4xl sm:text-5xl font-heading font-semibold text-[#190f14] dark:text-[#FFFDD0] tracking-tight">
            BloomChat
          </h1>
          <p className="text-base sm:text-lg text-[#301934]/80 dark:text-[#FADADD]/80 font-sans max-w-sm mx-auto">
            Experience elegant, fast, and secure communication like never before.
          </p>
        </div>

        <motion.div 
          className="pt-6 w-full"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link href="/auth/login" className="flex items-center justify-center w-full py-4 rounded-full bg-gradient-to-r from-[#FFB6C1] to-[#F9D5E5] dark:from-[#420C20] dark:to-[#301934] text-[#190f14] dark:text-[#FFFDD0] font-medium text-lg shadow-lg hover:shadow-xl transition-all border border-white/30">
            Get Started
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
