"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Flower2,
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  Loader2,
  Sparkles,
} from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";
import { signup } from "@/lib/auth";
import { useAuthStore } from "@/store/auth.store";

function getPasswordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) return { score, label: "Weak", color: "#ef4444", width: "33%" };
  if (score <= 3) return { score, label: "Fair", color: "#f97316", width: "66%" };
  return { score, label: "Strong", color: "#22c55e", width: "100%" };
}

export default function SignupPage() {
  const PETAL_CONFIG = [
  { id: 1, startX: "15vw", endX: "25vw", startRot: 45, endRot: 405, duration: 18, delay: 0, scale: 0.8 },
  { id: 2, startX: "85vw", endX: "65vw", startRot: 120, endRot: 480, duration: 22, delay: 2, scale: 1.2 },
  { id: 3, startX: "35vw", endX: "45vw", startRot: 15, endRot: 375, duration: 20, delay: 4, scale: 0.9 },
  { id: 4, startX: "65vw", endX: "85vw", startRot: 210, endRot: 570, duration: 24, delay: 6, scale: 1.1 },
  { id: 5, startX: "5vw", endX: "15vw", startRot: 80, endRot: 440, duration: 26, delay: 8, scale: 0.7 },
  { id: 6, startX: "45vw", endX: "35vw", startRot: 300, endRot: 660, duration: 19, delay: 1, scale: 1.3 },
  { id: 7, startX: "75vw", endX: "95vw", startRot: 150, endRot: 510, duration: 21, delay: 3, scale: 1.0 },
  { id: 8, startX: "25vw", endX: "5vw", startRot: 330, endRot: 690, duration: 23, delay: 5, scale: 0.85 },
];

const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});

  const strength = getPasswordStrength(form.password);

  const update = useCallback(
    (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    },
    []
  );

  const validate = (): boolean => {
    const errs: Partial<Record<keyof typeof form, string>> = {};
    if (form.firstName.trim().length < 2) errs.firstName = "Min 2 chars";
    if (form.lastName.trim().length < 2) errs.lastName = "Min 2 chars";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Valid email required";
    if (form.password.length < 8) errs.password = "Min 8 chars";
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) errs.password = "Uppercase, lowercase & number required";
    if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    if (!form.terms) errs.terms = "You must agree to terms";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const result = await signup({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      setUser(result.user);
      setSuccess(true);
      toast.success(result.message, {
        description: `Welcome to BloomChat, ${result.user.firstName}! 🌸`,
      });

      setTimeout(() => router.push("/dashboard"), 2500);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Signup failed. Please try again.";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-[#FFF5F9] dark:bg-[#1A1520] font-sans">
      {/* ─── Premium Animated Background ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        {/* Soft gradient mesh */}
        <div className="absolute inset-0 opacity-40 dark:opacity-20 mix-blend-multiply dark:mix-blend-screen" 
             style={{ backgroundImage: "radial-gradient(at 0% 0%, #FFD6E8 0px, transparent 50%), radial-gradient(at 100% 0%, #F8C8DC 0px, transparent 50%), radial-gradient(at 100% 100%, #D89CA4 0px, transparent 50%), radial-gradient(at 0% 100%, #FF6FAE 0px, transparent 50%)" }} />
        
        {/* Animated Blobs */}
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-[#FFD6E8]/40 dark:bg-[#FF6FAE]/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.2, 1] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -left-[10%] w-[700px] h-[700px] bg-[#F8C8DC]/40 dark:bg-[#D89CA4]/10 rounded-full blur-[120px]"
        />

        {/* Floating Petals / Particles */}
        {PETAL_CONFIG.map((config, i) => (
          <motion.div
            key={`petal-${config.id}`}
            initial={{ y: "120vh", x: config.startX, rotate: config.startRot, scale: config.scale }}
            animate={{ y: "-20vh", x: config.endX, rotate: config.endRot }}
            transition={{ duration: config.duration, repeat: Infinity, ease: "linear", delay: config.delay }}
            className="absolute opacity-30 dark:opacity-20 text-[#FF6FAE]"
          >
            {i % 2 === 0 ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C12 2 15 5 15 9C15 13 12 17 12 17C12 17 9 13 9 9C9 5 12 2 12 2Z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-[#D89CA4]">
                <circle cx="12" cy="12" r="8" />
              </svg>
            )}
          </motion.div>
        ))}
      </div>

      {/* ─── Main Glassmorphic Card ─── */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.25 }}
        className="z-10 w-full max-w-[560px] md:max-w-[580px] bg-white/60 dark:bg-[#2C2435]/40 backdrop-blur-[24px] border border-white/80 dark:border-white/10 rounded-[32px] p-8 md:p-12 mx-4 my-8 shadow-[0_24px_64px_-12px_rgba(255,111,174,0.15)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden"
      >
        {/* Subtle top border glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-transparent via-[#FF6FAE] to-transparent opacity-50" />

        {/* Decorative corner flowers */}
        <Flower2 className="absolute -top-4 -left-4 w-24 h-24 text-[#FFD6E8]/40 dark:text-[#FF6FAE]/10 -rotate-45 pointer-events-none" />
        <Flower2 className="absolute -bottom-4 -right-4 w-32 h-32 text-[#FFD6E8]/30 dark:text-[#FF6FAE]/10 rotate-45 pointer-events-none" />

        {/* Header */}
        <div className="flex flex-col items-center mb-10 relative">
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 rounded-3xl bg-gradient-to-tr from-white/80 to-white/40 dark:from-[#2C2435]/80 dark:to-[#2C2435]/40 shadow-xl shadow-[#FFD6E8]/50 dark:shadow-none border border-white/60 dark:border-white/10 backdrop-blur-md mb-6 relative group"
            >
              <div className="absolute inset-0 rounded-3xl bg-[#FF6FAE] opacity-0 group-hover:opacity-10 transition-opacity" />
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="bloom"
                    initial={{ scale: 0.5, rotate: -180, opacity: 0 }}
                    animate={{ scale: [1.2, 1], rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  >
                    <Flower2 className="w-10 h-10 text-[#FF6FAE]" />
                  </motion.div>
                ) : (
                  <motion.div key="flower" animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
                    <Flower2 className="w-10 h-10 text-[#2C2435] dark:text-[#FFD6E8]" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Link>
          <h1 className="text-[32px] md:text-[52px] leading-tight font-bold text-[#2C2435] dark:text-white tracking-tight text-center relative">
            {success ? "Blossomed!" : "Create Account"}
            <Sparkles className="absolute -top-1 -right-8 w-6 h-6 text-[#FF6FAE] opacity-60" />
          </h1>
          <p className="text-[16px] md:text-[18px] text-[#7B6C78] dark:text-[#D89CA4] mt-2 text-center font-medium">
            {success
              ? "Your account is ready. Redirecting..."
              : "Join BloomChat for a beautiful experience."}
          </p>
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success-state"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 space-y-6"
            >
              <div className="w-20 h-20 rounded-full bg-[#22C55E]/10 flex items-center justify-center border border-[#22C55E]/20 relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                >
                  <CheckCircle2 className="w-10 h-10 text-[#22C55E]" />
                </motion.div>
                <div className="absolute inset-0 rounded-full animate-ping bg-[#22C55E]/10" />
              </div>
              <p className="text-center text-[18px] text-[#2C2435] dark:text-white font-medium">
                Successfully signed up! Taking you to the dashboard.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="signup-form"
              onSubmit={handleSubmit}
              className="space-y-6 relative"
              noValidate
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Name row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-4">
                <FloatingInput
                  id="firstName"
                  label="First Name"
                  type="text"
                  icon={User}
                  value={form.firstName}
                  onChange={update("firstName")}
                  disabled={isLoading}
                  error={errors.firstName}
                />
                <FloatingInput
                  id="lastName"
                  label="Last Name"
                  type="text"
                  icon={User}
                  value={form.lastName}
                  onChange={update("lastName")}
                  disabled={isLoading}
                  error={errors.lastName}
                />
              </div>

              {/* Email */}
              <FloatingInput
                id="email"
                label="Email Address"
                type="email"
                icon={Mail}
                value={form.email}
                onChange={update("email")}
                disabled={isLoading}
                error={errors.email}
              />

              {/* Password */}
              <div className="space-y-2">
                <FloatingInput
                  id="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  icon={Lock}
                  value={form.password}
                  onChange={update("password")}
                  disabled={isLoading}
                  error={errors.password}
                  actionIcon={showPassword ? EyeOff : Eye}
                  onAction={() => setShowPassword(!showPassword)}
                />
                
                {/* Strength meter */}
                {form.password.length > 0 && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="px-2">
                    <div className="flex justify-between items-center mb-1.5">
                      <p className="text-[13px] font-semibold transition-colors" style={{ color: strength.color }}>
                        {strength.label}
                      </p>
                    </div>
                    <div className="h-1.5 w-full bg-[#E5E7EB] dark:bg-[#3F334D] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full transition-all duration-500 ease-out"
                        style={{ backgroundColor: strength.color, width: strength.width }}
                      />
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Confirm Password */}
              <FloatingInput
                id="confirmPassword"
                label="Confirm Password"
                type={showConfirm ? "text" : "password"}
                icon={Lock}
                value={form.confirmPassword}
                onChange={update("confirmPassword")}
                disabled={isLoading}
                error={errors.confirmPassword}
                actionIcon={showConfirm ? EyeOff : Eye}
                onAction={() => setShowConfirm(!showConfirm)}
              />

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 px-2 pt-2">
                <div className="relative flex items-center justify-center mt-0.5">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={form.terms}
                    onChange={update("terms")}
                    className="peer appearance-none w-5 h-5 border-2 border-[#D89CA4] dark:border-[#7B6C78] rounded-[6px] bg-white dark:bg-black/20 checked:bg-[#FF6FAE] checked:border-[#FF6FAE] transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF6FAE]/40 focus:ring-offset-2 dark:focus:ring-offset-[#1A1520]"
                  />
                  <CheckCircle2 className="absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                </div>
                <label htmlFor="terms" className="text-[14px] text-[#7B6C78] dark:text-[#D89CA4] leading-relaxed cursor-pointer select-none">
                  I agree to the{" "}
                  <Link href="#" className="font-semibold text-[#FF6FAE] hover:text-[#e05898] transition-colors">Terms of Service</Link>
                  {" "}and{" "}
                  <Link href="#" className="font-semibold text-[#FF6FAE] hover:text-[#e05898] transition-colors">Privacy Policy</Link>
                </label>
              </div>
              {errors.terms && <p className="text-[13px] text-red-500 pl-2 -mt-2">{errors.terms}</p>}

              {/* Submit */}
              <motion.button
                whileHover={{ scale: isLoading ? 1 : 1.02, y: isLoading ? 0 : -2 }}
                whileTap={{ scale: isLoading ? 1 : 0.98 }}
                type="submit"
                disabled={isLoading}
                className="group relative w-full h-[56px] mt-6 rounded-[20px] bg-gradient-to-r from-[#FF6FAE] to-[#F8C8DC] text-white font-semibold text-[18px] shadow-[0_8px_20px_rgba(255,111,174,0.3)] hover:shadow-[0_12px_28px_rgba(255,111,174,0.4)] dark:shadow-[0_8px_20px_rgba(255,111,174,0.2)] transition-all overflow-hidden flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed border border-white/20"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                {isLoading ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>

        <p className="mt-8 text-center text-[15px] text-[#7B6C78] dark:text-[#D89CA4] font-medium">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-bold text-[#FF6FAE] hover:text-[#e05898] transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-current after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

// ─── Floating Label Input Component ───
interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: React.ElementType;
  error?: string;
  actionIcon?: React.ElementType;
  onAction?: () => void;
}

function FloatingInput({ label, icon: Icon, error, actionIcon: ActionIcon, onAction, ...props }: FloatingInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = Boolean(props.value);
  const active = isFocused || hasValue;

  return (
    <div className="relative group">
      <div className={`relative flex items-center bg-white/70 dark:bg-[#3F334D]/40 backdrop-blur-md border rounded-[20px] transition-all duration-300 overflow-hidden ${
        error ? 'border-red-400 dark:border-red-500/50' : 
        isFocused ? 'border-[#FF6FAE] shadow-[0_0_0_4px_rgba(255,111,174,0.15)]' : 
        'border-white/80 dark:border-white/5 hover:border-[#D89CA4]/50 dark:hover:border-[#FFD6E8]/30'
      }`}>
        
        {/* Left Icon */}
        <div className="absolute left-4 flex items-center justify-center h-full pointer-events-none">
          <Icon className={`w-5 h-5 transition-colors duration-300 ${isFocused ? 'text-[#FF6FAE]' : 'text-[#D89CA4] dark:text-[#7B6C78]'}`} />
        </div>

        {/* Input */}
        <input
          {...props}
          onFocus={(e) => { setIsFocused(true); props.onFocus?.(e); }}
          onBlur={(e) => { setIsFocused(false); props.onBlur?.(e); }}
          className={`w-full h-[56px] pl-12 bg-transparent text-[16px] text-[#2C2435] dark:text-white focus:outline-none disabled:opacity-50 z-10 transition-all pt-4 ${ActionIcon ? 'pr-12' : 'pr-4'}`}
        />

        {/* Floating Label */}
        <label
          className={`absolute left-12 transition-all duration-300 pointer-events-none z-0 ${
            active 
              ? 'top-[6px] text-[12px] font-semibold text-[#FF6FAE]' 
              : 'top-[17px] text-[15px] font-medium text-[#7B6C78] dark:text-[#D89CA4]'
          }`}
        >
          {label}
        </label>

        {/* Right Action Icon (e.g. Password Toggle) */}
        {ActionIcon && (
          <button
            type="button"
            onClick={onAction}
            className="absolute right-3 flex items-center justify-center p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[#7B6C78] transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF6FAE]"
            tabIndex={-1}
          >
            <ActionIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute -bottom-5 left-3 text-[12px] font-medium text-red-500 whitespace-nowrap"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
