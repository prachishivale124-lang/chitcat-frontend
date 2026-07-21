"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Flower2,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { login } from "@/lib/auth";
import { useAuthStore } from "@/store/auth.store";

const inputCls =
  "peer w-full pl-11 pr-4 pt-5 pb-2 bg-white/40 dark:bg-black/30 backdrop-blur-sm border border-white/40 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FFB6C1] dark:focus:ring-[#F8C8DC]/60 transition-all text-[#190f14] dark:text-[#FFFDD0] placeholder-transparent disabled:opacity-50 text-sm shadow-inner";

const labelCls =
  "absolute left-11 top-1.5 text-[10px] sm:text-xs font-medium text-[#301934]/60 dark:text-[#FADADD]/60 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-[#420C20] dark:peer-focus:text-[#F8C8DC] pointer-events-none";

const iconCls = "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#420C20]/50 dark:text-[#F8C8DC]/50 peer-focus:text-[#420C20] dark:peer-focus:text-[#F8C8DC] transition-colors";

const PETAL_CONFIG = [
  { id: 1, startX: "10vw", endX: "30vw", startRot: 0, endRot: 360, duration: 16, delay: 0 },
  { id: 2, startX: "80vw", endX: "50vw", startRot: 90, endRot: 450, duration: 20, delay: 1.5 },
  { id: 3, startX: "40vw", endX: "70vw", startRot: 180, endRot: 540, duration: 18, delay: 3 },
  { id: 4, startX: "60vw", endX: "20vw", startRot: 270, endRot: 630, duration: 22, delay: 4.5 },
  { id: 5, startX: "20vw", endX: "80vw", startRot: 45, endRot: 405, duration: 24, delay: 6 },
  { id: 6, startX: "70vw", endX: "40vw", startRot: 135, endRot: 495, duration: 19, delay: 7.5 },
];

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = (): boolean => {
    const errs: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Please enter a valid email address";
    if (password.length < 1) errs.password = "Password is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const result = await login({ email: email.trim(), password });
      setUser(result.user);
      toast.success(`Welcome back, ${result.user.firstName}! 🌸`);
      router.push("/dashboard");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Login failed. Please try again.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-[#FADADD] via-[#F8C8DC] to-[#F9D5E5] dark:from-[#301934] dark:via-[#420C20] dark:to-[#190f14]">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-[#FFB6C1]/30 dark:bg-[#420C20]/50 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#F9D5E5]/40 dark:bg-[#F8C8DC]/20 rounded-full blur-[100px]"
        />
        {/* Floating petals animation */}
        {PETAL_CONFIG.map((config) => (
          <motion.div
            key={`login-petal-${config.id}`}
            initial={{ y: "110vh", x: config.startX, rotate: config.startRot }}
            animate={{ y: "-10vh", x: config.endX, rotate: config.endRot }}
            transition={{ duration: config.duration, repeat: Infinity, ease: "linear", delay: config.delay }}
            className="absolute text-pink-300/30 dark:text-pink-800/30 blur-[1px]"
          >
            <Flower2 className="w-8 h-8" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
        className="z-10 w-[calc(100%-2rem)] max-w-md bg-white/30 dark:bg-black/20 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-[2rem] p-7 sm:p-10 mx-auto my-8 shadow-[0_8px_32px_0_rgba(255,182,193,0.3)] dark:shadow-[0_8px_32px_0_rgba(66,12,32,0.5)]"
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
              className="p-3.5 rounded-2xl bg-gradient-to-tr from-white/60 to-white/20 dark:from-black/60 dark:to-black/20 shadow-lg border border-white/50 dark:border-white/10 backdrop-blur-md mb-4"
            >
              <Flower2 className="w-9 h-9 text-[#420C20] dark:text-[#F8C8DC]" />
            </motion.div>
          </Link>
          <h1 className="text-3xl font-heading font-bold text-[#190f14] dark:text-[#FFFDD0] tracking-tight">
            Welcome Back
          </h1>
          <p className="text-sm text-[#301934]/70 dark:text-[#FADADD]/70 mt-2 text-center font-medium">
            Enter your credentials to access BloomChat
          </p>
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          <motion.form
            key="login-form"
            onSubmit={handleSubmit}
            className="space-y-4.5"
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Email */}
            <div className="relative mt-2">
              <input
                type="email"
                id="email"
                placeholder="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((p) => ({ ...p, email: undefined }));
                }}
                disabled={isLoading}
                className={`${inputCls} ${errors.email ? "ring-2 ring-red-400 border-transparent" : ""}`}
              />
              <Mail className={iconCls} />
              <label htmlFor="email" className={labelCls}>Email Address</label>
              {errors.email && <p className="absolute -bottom-4 left-1 text-[10px] text-red-500">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((p) => ({ ...p, password: undefined }));
                }}
                disabled={isLoading}
                className={`${inputCls} pr-12 ${errors.password ? "ring-2 ring-red-400 border-transparent" : ""}`}
              />
              <Lock className={iconCls} />
              <label htmlFor="password" className={labelCls}>Password</label>
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#420C20]/50 dark:text-[#F8C8DC]/50 hover:text-[#420C20] dark:hover:text-[#F8C8DC] transition-colors focus:outline-none"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              {errors.password && <p className="absolute -bottom-4 left-1 text-[10px] text-red-500">{errors.password}</p>}
            </div>

            {/* Forgot password */}
            <div className="flex justify-end pt-1 px-1">
              <Link
                href="#"
                className="text-[11px] font-semibold text-[#420C20] dark:text-[#F8C8DC] hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: isLoading ? 1 : 1.01, y: isLoading ? 0 : -2 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 mt-4 rounded-xl bg-gradient-to-r from-[#FFB6C1] to-[#F9D5E5] dark:from-[#420C20] dark:to-[#621132] text-[#190f14] dark:text-[#FFFDD0] font-bold shadow-[0_4px_14px_0_rgba(255,182,193,0.39)] dark:shadow-[0_4px_14px_0_rgba(66,12,32,0.39)] hover:shadow-[0_6px_20px_rgba(255,182,193,0.23)] dark:hover:shadow-[0_6px_20px_rgba(66,12,32,0.23)] transition-all border border-white/30 dark:border-white/10 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </motion.form>
        </AnimatePresence>

        <p className="mt-7 text-center text-sm text-[#301934]/80 dark:text-[#FADADD]/80 font-medium">
          Don&apos;t have an account?{" "}
          <Link
            href="/auth/signup"
            className="font-bold text-[#420C20] dark:text-[#F8C8DC] hover:text-pink-600 dark:hover:text-pink-400 transition-colors underline decoration-2 underline-offset-4"
          >
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
